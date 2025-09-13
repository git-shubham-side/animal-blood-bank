const Joi = require("joi");
const { join } = require("path");

const registerSchema = Joi.object({
  register: Joi.object({
    species_type: Joi.string().required(),
    breed: Joi.string().required(),
    blood_group: Joi.string().required(),
    age_year: Joi.number().required(),
    owner_name: Joi.string().required(),
    contact_no: Joi.string().required(),
    city: Joi.string().required(),
    address: Joi.string().required(),
    diseased: Joi.boolean().required(),
    blood_donation_date: Joi.date(),
  }),
});

module.exports = registerSchema;
