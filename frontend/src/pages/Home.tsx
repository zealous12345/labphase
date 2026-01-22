import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import api from '@/api/axios';
import { Car } from '@/types';

const Home = () => {
    const [featuredCars, setFeaturedCars] = useState<Car[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const res = await api.get('/cars');
                const cars = Array.isArray(res.data) ? res.data : res.data.cars || [];
                setFeaturedCars(cars.slice(0, 3)); // Show top 3
            } catch (err) {
                console.error("Failed to fetch cars", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCars();
    }, []);

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        src="/hero-car.png"
                        alt="Luxury Car"
                        className="w-full h-full object-cover animate-fade-in"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="max-w-2xl space-y-8 animate-slide-up">
                        <div className="inline-block px-4 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 backdrop-blur-sm">
                            <span className="text-brand-400 font-semibold text-sm tracking-wide uppercase">Premium Auto Dealership</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-white leading-tight">
                            Drive the <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">Extraordinary</span>
                        </h1>

                        <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-lg">
                            Discover a curated collection of the world's finest vehicles.
                            Elevate your journey with SunnyMotors' premium selection.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <Link to="/cars">
                                <Button size="lg" className="bg-brand-600 hover:bg-brand-700 text-white border-0 h-14 px-8 rounded-full text-lg shadow-lg shadow-brand-900/20 transition-transform active:scale-95">
                                    Browse Collection
                                </Button>
                            </Link>
                            <Link to="/contact">
                                <Button size="lg" variant="outline" className="text-white border-white/20 bg-white/5 hover:bg-white/10 hover:text-white hover:border-white/40 h-14 px-8 rounded-full text-lg backdrop-blur-sm transition-all">
                                    Contact Us
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-slate-50 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                    <div className="text-center mb-16 max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Why Choose SunnyMotors?</h2>
                        <p className="text-lg text-slate-600">Experience the difference of premium service and uncompromising quality in every interaction.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Star className="h-8 w-8 text-brand-600" />}
                            title="Premium Selection"
                            description="Only the highest quality vehicles meet our rigorous standards for performance and luxury."
                        />
                        <FeatureCard
                            icon={<Shield className="h-8 w-8 text-brand-600" />}
                            title="Verified Reliability"
                            description="Every car undergoes a comprehensive 150-point technical inspection for your complete peace of mind."
                        />
                        <FeatureCard
                            icon={<Zap className="h-8 w-8 text-brand-600" />}
                            title="Instant Processing"
                            description="Streamlined digital buying process designed to get you on the road faster than ever before."
                        />
                    </div>
                </div>
            </section>

            {/* Featured Cars Section */}
            <section className="py-24 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Featured Vehicles</h2>
                            <p className="text-slate-600 max-w-xl">Explore our hand-picked selection of the week's most exclusive arrivals.</p>
                        </div>
                        <Link to="/cars" className="hidden sm:flex items-center text-brand-600 font-semibold hover:text-brand-700 group bg-brand-50 px-4 py-2 rounded-full transition-colors">
                            View all cars <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {featuredCars.map((car) => (
                                <Card key={car._id} className="overflow-hidden border border-slate-100 shadow-lg hover:shadow-xl transition-all duration-300 group bg-white rounded-2xl">
                                    <div className="aspect-w-16 aspect-h-10 relative h-56 overflow-hidden">
                                        {car.images && car.images.length > 0 ? (
                                            <img
                                                src={car.images[0]}
                                                alt={`${car.brand} ${car.model}`}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="flex items-center justify-center h-full bg-slate-100 text-slate-400">
                                                <span className="text-sm font-medium">No Image Available</span>
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-bold text-slate-900 shadow-sm z-10">
                                            ${car.price.toLocaleString()}
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <div className="mb-4">
                                            <h3 className="text-xl font-display font-bold text-slate-900 mb-1 group-hover:text-brand-600 transition-colors">
                                                {car.brand} {car.model}
                                            </h3>
                                            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                                                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">{car.year}</span>
                                                <span>•</span>
                                                <span>{car.category}</span>
                                            </div>
                                        </div>
                                        <p className="text-slate-600 text-sm line-clamp-2 mb-6 h-10 leading-relaxed">
                                            {car.description}
                                        </p>
                                        <Link to={`/cars/${car._id}`} className="block">
                                            <Button className="w-full bg-slate-900 hover:bg-brand-600 text-white rounded-xl h-11 transition-colors">
                                                View Details
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}

                    <div className="mt-12 text-center sm:hidden">
                        <Link to="/cars">
                            <Button variant="outline" className="w-full rounded-xl h-12 border-slate-300 text-slate-700">View All Cars</Button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="flex flex-col items-center text-center p-8 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
        <div className="p-4 bg-brand-50 rounded-2xl mb-6 group-hover:bg-brand-600 transition-colors duration-300">
            <div className="group-hover:text-white transition-colors duration-300 child-svg-white">
                {icon}
            </div>
        </div>
        <h3 className="text-xl font-display font-bold mb-3 text-slate-900">{title}</h3>
        <p className="text-slate-500 leading-relaxed">{description}</p>
    </div>
);

export default Home;
