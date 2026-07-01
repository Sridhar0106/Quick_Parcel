import React from 'react';
import { motion } from 'framer-motion';
import { 
    Clock, Smartphone, Bell, ShoppingBag, Truck, Heart, 
    ArrowRight, Star, MapPin, Store, UtensilsCrossed, 
    PackageCheck, ThumbsUp, Facebook, Twitter, Instagram, 
    Linkedin, XCircle, CheckCircle2, ChevronRight, Play, Users
} from 'lucide-react';
import { Link } from 'react-router-dom';
import '../about.css'; 

const About = () => {
    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const stagger = {
        visible: { transition: { staggerChildren: 0.1 } }
    };

    return (
        <div className="about-replica-page">
            
            {/* 1. HERO SECTION */}
            <section className="replica-hero">
                <div className="replica-hero-bg"></div>
                <div className="replica-hero-container">
                    <motion.div 
                        className="hero-content"
                        initial="hidden"
                        animate="visible"
                        variants={stagger}
                    >
                        <motion.span variants={fadeUp} className="hero-eyebrow">ABOUT US</motion.span>
                        <motion.h1 variants={fadeUp} className="hero-title">
                            Pack Your<br/>
                            <span className="text-orange">Taste</span> in a Bag
                        </motion.h1>
                        <motion.h2 variants={fadeUp} className="hero-subtitle">
                            Skip the Queue, Enjoy the Taste
                        </motion.h2>
                        <motion.p variants={fadeUp} className="hero-desc">
                            QuickParcel is a smart food pre-ordering platform that helps you order from your favorite restaurants before arriving. We reduce waiting time and give you a smooth, fast & delightful parcel experience.
                        </motion.p>
                        <motion.div variants={fadeUp} className="hero-buttons">
                            <Link to="/menu" className="btn-primary">
                                Explore Parcel Hubs <ArrowRight size={18} />
                            </Link>
                            <a href="#how-it-works" className="btn-outline">
                                <Play size={18} className="text-orange" /> How It Works
                            </a>
                        </motion.div>
                    </motion.div>

                    <motion.div 
                        className="hero-visual"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                    >
                        <div className="hero-visual-glow"></div>
                        <img 
                            src="/about-assets/final_user_hero_bg.png" 
                            alt="QuickParcel Bag" 
                            className="hero-center-img" 
                        />
                    </motion.div>
                </div>
            </section>

            {/* 2. PROBLEM & SOLUTION SECTION */}
            <section className="section-wrap">
                <motion.div 
                    className="ps-grid"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={stagger}
                >
                    {/* Problem Card */}
                    <motion.div variants={fadeUp} className="ps-card problem">
                        <div className="ps-image-col">
                            <img src="/about-assets/crowded_queue_problem_1781604259166.png" alt="Crowded Restaurant" />
                        </div>
                        <div className="ps-text-col">
                            <h3 className="section-title text-2xl mb-2">
                                The <span className="text-orange">Problem</span> We Solve
                            </h3>
                            <p className="section-subtitle mb-4 text-sm">
                                Long waiting times and heavy crowds make parcel ordering a frustrating experience.
                            </p>
                            <ul className="ps-list">
                                <li><XCircle size={18} className="ps-icon red shrink-0 mt-0.5" /> Long queues at popular restaurants</li>
                                <li><XCircle size={18} className="ps-icon red shrink-0 mt-0.5" /> Uncertainty about food preparation time</li>
                                <li><XCircle size={18} className="ps-icon red shrink-0 mt-0.5" /> Peak hour rush & crowd</li>
                                <li><XCircle size={18} className="ps-icon red shrink-0 mt-0.5" /> Manual order handling & delays</li>
                                <li><XCircle size={18} className="ps-icon red shrink-0 mt-0.5" /> Limited delivery options</li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* Solution Card */}
                    <motion.div variants={fadeUp} className="ps-card solution">
                        <div className="ps-text-col">
                            <h3 className="section-title text-2xl mb-2">
                                Our <span className="text-orange">Solution</span>
                            </h3>
                            <p className="section-subtitle mb-4 text-sm">
                                QuickParcel brings a smarter way to order food from your favorite restaurants.
                            </p>
                            <ul className="ps-list">
                                <li><CheckCircle2 size={18} className="ps-icon green shrink-0 mt-0.5" /> Pre-order from your favorite restaurants</li>
                                <li><CheckCircle2 size={18} className="ps-icon green shrink-0 mt-0.5" /> Real-time order updates</li>
                                <li><CheckCircle2 size={18} className="ps-icon green shrink-0 mt-0.5" /> Food prepared after confirmation</li>
                                <li><CheckCircle2 size={18} className="ps-icon green shrink-0 mt-0.5" /> Quick pickup or doorstep delivery</li>
                                <li><CheckCircle2 size={18} className="ps-icon green shrink-0 mt-0.5" /> Hassle-free & time-saving experience</li>
                            </ul>
                        </div>
                        <div className="ps-image-col" style={{ overflow: 'visible', background: 'transparent' }}>
                            <img src="/about-assets/mobile_app_mockup_1781605044069.png" alt="QuickParcel App" style={{ objectFit: 'contain', height: '120%' }} />
                        </div>
                    </motion.div>
                </motion.div>
            </section>

            {/* 3. HOW QUICKPARCEL WORKS */}
            <section id="how-it-works" className="section-wrap">
                <div className="section-header">
                    <h2 className="section-title">How <span className="text-orange">QuickParcel</span> Works</h2>
                    <p className="section-subtitle">A simple 8-step process to make your food ordering smooth and fast.</p>
                </div>

                <div className="timeline-container">
                    <div className="timeline-line"></div>
                    {[
                        { icon: <Store size={32}/>, title: "Choose\nRestaurant", desc: "Pick your favorite restaurant or hotel" },
                        { icon: <UtensilsCrossed size={32}/>, title: "Browse\nMenu", desc: "Explore the menu and choose items" },
                        { icon: <ShoppingBag size={32}/>, title: "Add to\nCart", desc: "Add your favorite food to cart" },
                        { icon: <Smartphone size={32}/>, title: "Place\nOrder", desc: "Place your order from anywhere" },
                        { icon: <ThumbsUp size={32}/>, title: "Order\nConfirmed", desc: "Restaurant confirms your order" },
                        { icon: <Clock size={32}/>, title: "Food\nPreparation", desc: "Your food is prepared fresh" },
                        { icon: <Bell size={32}/>, title: "Ready\nNotification", desc: "Get notified when your food is ready" },
                        { icon: <PackageCheck size={32}/>, title: "Pickup or\nDelivery", desc: "Collect your parcel or get it delivered" }
                    ].map((step, i) => (
                        <motion.div 
                            key={i} 
                            className="timeline-step"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <div className="timeline-icon-wrap">{step.icon}</div>
                            <div className="timeline-badge">{i + 1}</div>
                            <div className="timeline-title whitespace-pre-line">{step.title}</div>
                            <div className="timeline-desc">{step.desc}</div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 4. WHY CHOOSE QUICKPARCEL */}
            <section className="section-wrap">
                <div className="section-header">
                    <h2 className="section-title">Why Choose <span className="text-orange">QuickParcel?</span></h2>
                </div>

                <motion.div 
                    className="why-grid"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={stagger}
                >
                    {[
                        { icon: <Clock size={36}/>, title: "Skip Long Queues", desc: "Avoid waiting in long lines and collect your parcel instantly." },
                        { icon: <Clock size={36}/>, title: "Save Time", desc: "Pre-order and save your valuable time for better things." },
                        { icon: <Bell size={36}/>, title: "Real-Time Updates", desc: "Track your order status in real-time with live updates." },
                        { icon: <UtensilsCrossed size={36}/>, title: "Fresh Preparation", desc: "Food is prepared only after your order confirmation." },
                        { icon: <Truck size={36}/>, title: "Delivery Option", desc: "Get your favorite food delivered to your location." },
                        { icon: <Heart size={36}/>, title: "Support Local", desc: "We empower local restaurants and businesses." }
                    ].map((feature, i) => (
                        <motion.div key={i} variants={fadeUp} className="why-card">
                            <div className="why-icon">{feature.icon}</div>
                            <h3 className="why-title">{feature.title}</h3>
                            <p className="why-desc">{feature.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </section>

            {/* 5. STATISTICS SECTION */}
            <section className="section-wrap" style={{ paddingTop: 0 }}>
                <motion.div 
                    className="stats-banner"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    {[
                        { icon: <Store size={48} strokeWidth={1.5} />, num: "50+", label: "Partner Restaurants", desc: "Across Tamil Nadu" },
                        { icon: <ShoppingBag size={48} strokeWidth={1.5} />, num: "10,000+", label: "Orders Served", desc: "And Counting" },
                        { icon: <Users size={48} strokeWidth={1.5} />, num: "5,000+", label: "Happy Customers", desc: "Trust QuickParcel" },
                        { icon: <MapPin size={48} strokeWidth={1.5} />, num: "20+", label: "Cities Covered", desc: "Growing Faster" }
                    ].map((stat, i) => (
                        <div key={i} className="stat-item">
                            <div className="stat-icon">{stat.icon}</div>
                            <div>
                                <div className="stat-num">{stat.num}</div>
                                <div className="stat-label">{stat.label}</div>
                                <div className="stat-desc">{stat.desc}</div>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </section>

            {/* 6. MISSION & VISION */}
            <section className="section-wrap" style={{ paddingTop: 0 }}>
                <motion.div 
                    className="mv-grid"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={stagger}
                >
                    <motion.div variants={fadeUp} className="mv-card">
                        <img src="/about-assets/hero_ambience_bg_1781604125579.png" alt="Mission" />
                        <div className="mv-overlay"></div>
                        <div className="mv-content">
                            <h3 className="text-3xl font-bold mb-4">Our <span className="text-orange">Mission</span></h3>
                            <p className="text-gray-300 leading-relaxed">
                                To eliminate unnecessary waiting time and make food ordering more efficient for both customers and restaurants. We aim to deliver a seamless, fast, and satisfying food pickup experience.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div variants={fadeUp} className="mv-card">
                        <img src="/about-assets/cinematic_steaming_food_1781604314504.png" alt="Vision" />
                        <div className="mv-overlay"></div>
                        <div className="mv-content">
                            <h3 className="text-3xl font-bold mb-4">Our <span className="text-orange">Vision</span></h3>
                            <p className="text-gray-300 leading-relaxed">
                                To become the leading food parcel pre-ordering platform connecting customers and local restaurants across urban and rural communities through technology and trust.
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </section>

            {/* 7. TESTIMONIALS */}
            <section className="section-wrap" style={{ paddingTop: 0 }}>
                <div className="section-header">
                    <h2 className="section-title">What Our <span className="text-orange">Customers</span> Say</h2>
                </div>

                <div className="test-section">
                    <div className="test-grid">
                        {[
                            { name: "Arun Kumar", rating: 5, review: "QuickParcel saves so much time! I can order before I reach the restaurant and my food is always ready.", city: "Coimbatore" },
                            { name: "Priya Nair", rating: 5, review: "Best way to skip the queue. The real-time updates are awesome!", city: "Coimbatore" },
                            { name: "Vignesh P", rating: 5, review: "Love the delivery option. Food arrives hot and on time every single time.", city: "Erode" }
                        ].map((review, i) => (
                            <motion.div 
                                key={i} 
                                className="test-card"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                            >
                                <div className="quote-icon text-orange font-serif text-4xl leading-none">"</div>
                                <p className="test-text">{review.review}</p>
                                <div className="test-stars">
                                    {[...Array(5)].map((_, j) => <Star key={j} size={14} fill="currentColor" />)}
                                </div>
                                <div className="test-author">
                                    <div className="test-avatar">
                                        <div className="w-full h-full bg-gray-700 flex items-center justify-center text-sm font-bold">
                                            {review.name.charAt(0)}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="font-bold text-sm text-white">{review.name}</div>
                                        <div className="text-xs text-gray-400">{review.city}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 8. FINAL CTA SECTION */}
            <section className="section-wrap" style={{ paddingTop: 0 }}>
                <motion.div 
                    className="cta-banner"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="cta-bg"></div>
                    <div className="cta-glow"></div>
                    <div className="cta-content">
                        <h2 className="text-5xl font-bold mb-4">Ready to <span className="text-orange">Skip the Queue?</span></h2>
                        <p className="text-lg text-gray-300 mb-8">
                            Order your favorite meals before you arrive and enjoy a smarter food pickup experience.
                        </p>
                        <div className="flex gap-4">
                            <Link to="/menu" className="btn-primary">
                                Explore Parcel Hubs
                            </Link>
                            <Link to="/" className="btn-outline">
                                Order Now
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* 9. FOOTER */}
            <footer className="replica-footer">
                <div className="footer-top">
                    <div>
                        <Link to="/" className="footer-logo">
                            <ShoppingBag className="text-orange" />
                            Quick<span className="text-orange">Parcel</span>
                        </Link>
                        <p className="footer-subtitle">Pack Your Taste in a Bag</p>
                    </div>
                    
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/menu">Parcel Hubs</Link></li>
                            <li><Link to="/cart">Track Order</Link></li>
                            <li><Link to="/contact">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Support</h4>
                        <ul>
                            <li><a href="#">FAQs</a></li>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Refund Policy</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>Contact Us</h4>
                        <ul>
                            <li className="flex items-center gap-2"><Smartphone size={14}/> +91 98765 43210</li>
                            <li className="flex items-center gap-2 text-xs"><ShoppingBag size={14}/> support@quickparcel.com</li>
                            <li className="flex items-start gap-2 mt-2 leading-tight">
                                <MapPin size={14} className="shrink-0 mt-1"/> 
                                Coimbatore, Tamil Nadu, India
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="social-icons">
                        <a href="#" className="social-btn"><Facebook size={16}/></a>
                        <a href="#" className="social-btn"><Instagram size={16}/></a>
                        <a href="#" className="social-btn"><Twitter size={16}/></a>
                        <a href="#" className="social-btn"><Linkedin size={16}/></a>
                    </div>
                    <div className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} QuickParcel. All Rights Reserved.
                    </div>
                </div>
            </footer>

        </div>
    );
};

export default About;
