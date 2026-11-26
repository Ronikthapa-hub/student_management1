import expressAsyncHandler from "express-async-handler";

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// builds create / read / readSpecific / update / delete controllers for any model
export const makeCrud = (Model, label, { searchFields, filterFields = [] }) => {
  const create = expressAsyncHandler(async (req, res) => {
    const result = await Model.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({
      success: true,
      message: `${label} created successfully`,
      result: result,
    });
  });

  // supports ?search=&page=&limit= plus the filterFields (e.g. ?level=100)
  const read = expressAsyncHandler(async (req, res) => {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
    const query = {};

    if (req.query.search) {
      const regex = new RegExp(escapeRegex(String(req.query.search).trim()), "i");
      query.$or = searchFields.map((field) => ({ [field]: regex }));
    }
    filterFields.forEach((field) => {
      if (req.query[field]) query[field] = req.query[field];
    });

    const [result, total] = await Promise.all([
      Model.find(query)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Model.countDocuments(query),
    ]);

    res.status(200).json({
      success: true,
      message: `${label} read successfully`,
      result: result,
      meta: { total, page, limit, pages: Math.ceil(total / limit) || 1 },
    });
  });

  const readSpecific = expressAsyncHandler(async (req, res) => {
    const result = await Model.findById(req.params.id);
    if (!result) {
      res.status(404);
      throw new Error(`${label} not found`);
    }
    res.status(200).json({
      success: true,
      message: `${label} read successfully`,
      result: result,
    });
  });

  const update = expressAsyncHandler(async (req, res) => {
    const result = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!result) {
      res.status(404);
      throw new Error(`${label} not found`);
    }
    res.status(201).json({
      success: true,
      message: `${label} updated successfully`,
      result: result,
    });
  });

  const remove = expressAsyncHandler(async (req, res) => {
    const result = await Model.findByIdAndDelete(req.params.id);
    if (!result) {
      res.status(404);
      throw new Error(`${label} not found`);
    }
    res.status(200).json({
      success: true,
      message: `${label} deleted successfully`,
      result: result,
    });
  });

  return { create, read, readSpecific, update, remove };
};
