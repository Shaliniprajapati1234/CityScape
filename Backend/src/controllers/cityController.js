import City from "../models/City.js";

// Create a new city
export const createCity = async (req, res) => {
    try{
        const city = await City.create(req.body);

        res.status(201).json({
            success: true,
            message: "City created successfully",
            data: city,
        });
    } catch(error){
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get all cities

export const getAllCities = async (req, res) => {
    try{
        const cities = await City.find();

        res.status(200).json({
            success: true,
            count: cities.length,
            cities,
        });
    } catch(error){
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Get city using id

export const getCityById = async(req, res) => {
    try{
        const{id} = req.params;
        const city = await City.findById(id);

        if(!city){
            return res.status(404).json({
                success: false,
                message: "City not found",
            });
        }
        res.status(200).json({
            success: true,
            city,
        });
    }catch(error){
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Update city 

export const updateCity = async (req, res) => {
    try{
        const {id} = req.params;
        // const updatedCity = await City.returnOriginal(     #findByIdAndUpdate()--> replaced by returnOriginal()
        const updatedCity = await City.returnOriginal(
            id,
            req.body,
            {
                // new: true,   #it is now replace with returnDocument: "after"
                returnDocument: "after",
                runValidators: true,
            }
        );
        if(!updateCity){
            return res.status(404).json({
                success: false,
                message: "City not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "CIty Updated Successfully",
            city: updatedCity,
        });
    } catch(error){
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

// Delete city

export const deleteCity = async (req, res) => {
    try{
        const {id} = req.params;
        const deletedCity = await City.findByIdAndDelete(id);

        if(!deletedCity){
            return res.status(404).json({
                success: false,
                message: "City not found",
            });
        }
        res.status(200).json({
            success: true,
            message: "CIty deleted Successfully",
        });
    } catch(error){
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};