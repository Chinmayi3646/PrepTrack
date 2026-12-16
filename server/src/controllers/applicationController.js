
const mongoose = require("mongoose");
const JobApplication = require("../models/JobApplication");

// Get all applications
const getApplications = async (req, res, next) => {
  try {
    const applications = await JobApplication.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    next(error);
  }
};

// Get one application
const getApplicationById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID.",
      });
    }

    const application = await JobApplication.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// Create application
const createApplication = async (req, res, next) => {
  try {
    const { company, role, applicationDate, status, interviewDate, notes } =
      req.body;

    if (
      !company ||
      typeof company !== "string" ||
      !company.trim() ||
      !role ||
      typeof role !== "string" ||
      !role.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Company name and job role are required.",
      });
    }

    if (
      applicationDate &&
      Number.isNaN(Date.parse(applicationDate))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid application date.",
      });
    }

    if (
      interviewDate &&
      Number.isNaN(Date.parse(interviewDate))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid interview date.",
      });
    }

    const application = await JobApplication.create({
      company: company.trim(),
      role: role.trim(),
      applicationDate,
      status,
      interviewDate: interviewDate || null,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Application created successfully.",
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// Update application
const updateApplication = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID.",
      });
    }

    const { company, role, applicationDate, status, interviewDate } =
      req.body;

    if (
      (company !== undefined &&
        (typeof company !== "string" || !company.trim())) ||
      (role !== undefined &&
        (typeof role !== "string" || !role.trim()))
    ) {
      return res.status(400).json({
        success: false,
        message: "Company name and job role cannot be empty.",
      });
    }

    if (
      applicationDate &&
      Number.isNaN(Date.parse(applicationDate))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid application date.",
      });
    }

    if (
      interviewDate &&
      Number.isNaN(Date.parse(interviewDate))
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid interview date.",
      });
    }

    const updateData = { ...req.body };

    if (typeof company === "string") {
      updateData.company = company.trim();
    }

    if (typeof role === "string") {
      updateData.role = role.trim();
    }

    const application = await JobApplication.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application updated successfully.",
      data: application,
    });
  } catch (error) {
    next(error);
  }
};

// Delete application
const deleteApplication = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID.",
      });
    }

    const application = await JobApplication.findByIdAndDelete(
      req.params.id
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
};
