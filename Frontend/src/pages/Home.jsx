import { useState, useEffect } from "react";
import { getCities } from "../services/cityApi";
import CityCard from "../components/CityCard";

function Home() {
    const [cities, setCities] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCities = async () => {
        try {
            const response = await getCities();
            setCities(response.data.cities);
        } catch (error) {
            console.error("Error fetching cities:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCities();
    }, []);

    if (loading){
        return (
        <h1 className="text-center text-3xl mt-20">
            Loading Cities...
        </h1>
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h1 className="text-4xl font-bold text-center mb-10">
                Welcome to CityScape
            </h1>
            <p className="text-center text-gray-500 mt-4 mb-10">
                Discover India's Most Beautiful Cities
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {cities.map((city) => (
                    <CityCard key={city._id} city={city} />
                ))}
            </div>
        </div>
    );
}

export default Home;