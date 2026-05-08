const Joi = require("joi")

exports.clothingSchema = Joi.object({
    name: Joi.string().required(),
    imageUrl: Joi.string().required(),
    type: Joi.string().required(),
    season: Joi.string().required()
})