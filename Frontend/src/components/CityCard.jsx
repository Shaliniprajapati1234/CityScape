function CityCard({ city }){
    return(
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">
            <img
            src={city.heroImage}
            alt={city.name}
            className="w-full h-56 object-cover"
            />
            <div className="p-5">
                <h2 className="text-2xl font-bold text-gray-800">
                    {city.name}
                </h2>
                <p className="text-gray-600 mt-2">
                    {city.description}
                </p>
                <div className="flex justify-between mt-4 text-sm text-gray-700">
                    <span>
                        food: {city.famousFoods.length}
                    </span>
                </div>
                <button className="mt-5 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition">
                    View Details
                </button>
            </div>
        </div>
    );
}

export default CityCard;