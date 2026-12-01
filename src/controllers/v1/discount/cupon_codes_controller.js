const CouponCodes = require("../../../mongo/models/discount");
const dayjs = require("dayjs");
const utc = require("dayjs/plugin/utc");
const timezone = require("dayjs/plugin/timezone");
const advanced = require("dayjs/plugin/advancedFormat");
const { validationResult } = require("express-validator");

const createCupon = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res
        .status(400)
        .send({ status: "FIELD EMPTY", message: errors.array() });
    }
    const { code, isPercent, amount, expireDate, isActive, useLimit } =
      req.body;

    await CouponCodes.create({
      code: code.toUpperCase(),
      isPercent,
      amount,
      expireDate,
      isActive,
      useLimit,
    });
    res.send({ status: "OK", message: "CouponCodes created" });
  } catch (error) {
    console.log("ERROR", error);
    if (error.code && error.code === 11000) {
      res
        .status(400)
        .send({ status: "DUPLICATED CODE", message: error.keyValue });
      return;
    }
    res.status(500).send({ status: "ERROR", message: error.message });
  }
};

const validateCoupon = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { coupon } = req.body;

    dayjs.extend(timezone);
    dayjs.extend(utc);
    dayjs.extend(advanced);
    const dateNow = new dayjs().tz("America/Guayaquil");

    const couponValid = await CouponCodes.findOne(
      {
        code: coupon,
        isActive: true,
        expireDate: { $gte: dateNow },
      },
      {
        isActive: 0,
        expireDate: 0,
        useLimit: 0,
        createdAt: 0,
        updatedAt: 0,
      }
    );
    if (!couponValid) {
      res
        .status(400)
        .send({ status: "ERROR", message: "Coupon invalid or expiredo" });
    } else {
      res.send({ status: "OK", message: "valid coupon", data: couponValid });
    }
  } catch (error) {
    console.log("ERROR", error);
    res.status(500).send({ status: "ERROR", message: error.message });
  }
};

const getAllCoupons = async (req, res) => {
  try {
    const coupons = await CouponCodes.find({
      isActive: true,
    });
    res.send({
      status: "OK",
      data: coupons,
      message: "Coupons saccessfull found",
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error getting coupons" });
  }
};

const getOneCoupons = async (req, res) => {
  try {
    const { id } = req.params;
    const coupon = await CouponCodes.findOne({
      _id: id,
      isActive: true,
    });
    res.send({
      status: "OK",
      data: coupon,
      message: "Coupons saccessfull found",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ status: "ERROR", message: "Error getting coupons" });
  }
};

const deleteCoupon = async (req, res) => {
  try {
    const { id } = req.params;
    const coupon = await CouponCodes.deleteOne({
      _id: id,
    });
    res.send({ status: "OK", message: "Coupon saccessfully deleted" });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).send({ status: "ERROR", message: "Error deleting coupon" });
  }
};
module.exports = {
  createCupon,
  getAllCoupons,
  getOneCoupons,
  validateCoupon,
  deleteCoupon,
};
