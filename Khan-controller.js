const enqueryModle = require("../Modle/khan-modle");



let enqueryInsert = async (req, res) => {
    try {
        let { name, phone ,date ,time,message } = req.body;


        let enquiry = new enqueryModle({
            name,
            phone,
            date,
            time,
            message
        });

        await enquiry.save();


        res.send({ status: 1, message: "Information Saved Successfully!" , Data:enquiry });

    } catch (err) {
        res.send({ status: 0, message: "Error while saving data", error: err });
    }
}

module.exports = {enqueryInsert}

