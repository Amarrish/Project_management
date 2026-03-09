const cloudinary = require("cloudinary").v2;

async function uploadFile(file){

    const b64 = Buffer.from(file.buffer).toString("base64");

    const dataURI =
        "data:" + file.mimetype + ";base64," + b64;

    const result = await cloudinary.uploader.upload(
        dataURI,
        { resource_type: "auto" }
    );

    return {
        url: result.secure_url,
        public_id: result.public_id
    };
}

module.exports = uploadFile;