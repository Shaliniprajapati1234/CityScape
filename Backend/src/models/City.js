import mongoose from "mongoose";

const citySchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
        },
        heroImage:{
            type: String,
            default:"",
        },
        touristPlaces: [{
            name: String,
            image: String,
            location: String,
        },
        ],

        famousFoods: [
            {
                name: String,
                image: String,
            },
        ],
    },

    {
        timestamps: true,
    }
);

const City = mongoose.model("City", citySchema);

export default City;