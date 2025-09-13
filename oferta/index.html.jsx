import React from 'react';
import { Button } from "@/components/ui/button";
import { Check, Shield, Truck, Award } from 'lucide-react';
import PieChart from '@/components/PieChart';
import FloatingFlames from '@/components/FloatingFlames';
// Import images
import fatBurnProduct from '@/assets/fat-burn-product.jpg';
import fitnessCharacterBg from '@/assets/fitness-character-bg.jpg';
import testimonial1 from '@/assets/testimonial-1.jpg';
import testimonial2 from '@/assets/testimonial-2.jpg';
import testimonial3 from '@/assets/testimonial-3.jpg';
import testimonial4 from '@/assets/testimonial-4.jpg';
// Import ingredient images
import ingredientNettleRoot from '@/assets/ingredient-nettle-root.jpg';
import ingredientPhenylcapsaicin from '@/assets/ingredient-phenylcapsaicin.jpg';
import ingredientBitterOrange from '@/assets/ingredient-bitter-orange.jpg';
import ingredientGrainsParadise from '@/assets/ingredient-grains-paradise.jpg';
import fitnessCharacterReview from '@/assets/fitness-character-review.jpg';
import realisticFitnessCharacter from '@/assets/realistic-fitness-character.jpg';
import fitnessGraySilhouette from '@/assets/fitness-silhouette-gray.jpg';

const Index = () => {
  const benefits = [
    "Reduction of adipose tissue",
    "Better body weight control", 
    "More efficient metabolism",
    "High performance",
    "Less fatigue"
  ];

  const ingredients = [
    {
      name: "Indian nettle root extract",
      concentration: "10% forskolin",
      description: "Stimulates lipase and acts as an effective thermogenic, contributing to metabolism acceleration.",
      image: ingredientNettleRoot
    },
    {
      name: "aXivite® - microencapsulated phenylcapsaicin", 
      concentration: "1% phenylcapsaicin",
      description: "Microcapsule form absorbed 4 times better, intensifies the burning of adipose tissue.",
      image: ingredientPhenylcapsaicin
    },
    {
      name: "Bitter orange fruit extract",
      concentration: "6% synephrine", 
      description: "Natural fat burner that accelerates lipid breakdown by stimulating thermogenesis.",
      image: ingredientBitterOrange
    },
    {
      name: "Grains of paradise seed extract",
      concentration: "12.5% 6-paradol",
      description: "Increases energy expenditure and stimulates fat burning with thermogenic properties.",
      image: ingredientGrainsParadise
    }
  ];

  const testimonials = [
    {
      name: "Jeanette",
      text: "I admit that until now I didn't believe in the effectiveness of any fat burners. I was encouraged to try Fat Burn Active and I must say I was positively surprised. I quickly noticed that I had more strength during workouts and the reduction was much faster.",
      image: testimonial1
    },
    {
      name: "Carlos",
      text: "As an athlete, I always looked for supplements that really made a difference. Fat Burn Active exceeded my expectations. I feel more energy in training and results appear faster.",
      image: testimonial2
    },
    {
      name: "Marina", 
      text: "I combined Fat Burn Active with my beach running routine. The results were incredible! I lost fat while maintaining muscle mass, exactly what I wanted.",
      image: testimonial3
    },
    {
      name: "Ricardo",
      text: "I train in the park every day and Fat Burn Active gave me that extra boost I needed. More energy, less fatigue and visible results in just a few weeks.",
      image: testimonial4
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      
      {/* Hero Section with Floating Flames */}
      <section className="relative bg-gradient-to-br from-black via-gray-900 to-black py-20 overflow-hidden">
        {/* Urgency Trigger - Top of Hero */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-red-600 via-red-500 to-red-600 border-b-4 border-red-400 py-6 px-4 z-20">
          <div className="container mx-auto">
            <div className="flex items-center justify-center space-x-2 text-black font-bold text-lg">
              <span>🔥 LIMITED OFFER - ONLY 48 HOURS REMAINING!</span>
            </div>
            <p className="text-sm text-black/90 mt-1 text-center">Don't miss this exclusive discount - Limited stock!</p>
          </div>
        </div>
        
        <FloatingFlames />
        
        <div className="container mx-auto px-6 relative z-10 pt-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-white">FAT BURN ACTIVE</span>
                <span className="block text-secondary text-3xl lg:text-4xl mt-2">
                  LOSE WEIGHT THANKS TO THE POWER OF NATURE
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed font-semibold">
                Fat Burn Active is a dietary supplement with advanced composition that 
                effectively accelerates the burning of adipose tissue and allows you 
                to achieve your desired silhouette.
              </p>

              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-white">
                  THE PRODUCT INGREDIENTS PROVIDE:
                </h3>
                <div className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-lg text-gray-200 font-semibold">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>


              <a href="https://nplink.net/jnstwrcy" target="_blank" rel="noopener noreferrer">
                <Button variant="fire-cta" size="lg" className="mt-4 font-bold animate-button-bounce">
                  BUY ON OFFICIAL PAGE
                </Button>
              </a>
            </div>

            <div className="flex justify-center relative">
              <div className="relative">
                {/* Fitness gray silhouette - positioned from center to right */}
                <img 
                  src={fitnessGraySilhouette} 
                  alt="" 
                  className="absolute right-0 top-0 w-2/3 h-full object-contain object-right opacity-30 z-1"
                />
                {/* Realistic fitness character background */}
                <img 
                  src={realisticFitnessCharacter} 
                  alt="" 
                  className="absolute inset-0 w-full h-full object-contain opacity-30 z-2"
                />
                {/* Fitness character background */}
                <img 
                  src={fitnessCharacterBg} 
                  alt="" 
                  className="absolute inset-0 w-full h-full object-contain opacity-20 z-3"
                />
                {/* Product image */}
                <img 
                  src={fatBurnProduct} 
                  alt="Fat Burn Active Product" 
                  className="relative z-10 w-full max-w-md h-auto animate-pulse-glow"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Guarantee Icons */}
        <div className="container mx-auto px-6 mt-16 relative z-10">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            <div className="flex flex-col items-center space-y-3">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <span className="font-bold">24H SHIPPING</span>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
              <span className="font-bold">PREMIUM PRODUCT</span>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <span className="font-bold">SECURITY GUARANTEE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-4">
            DISCOVER FAT BURN ACTIVE
          </h2>
          <p className="text-xl text-muted-foreground text-center max-w-4xl mx-auto mb-16 font-semibold">
            Fat Burn Active is a scientifically developed product to ensure 
            maximum results in the shortest possible time. From the first 
            days of use, it stimulates body processes that effectively support fat 
            burning and facilitate the implementation of training plans.
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Promotes adipose tissue burning", desc: "The ingredients support lipolysis in various ways, acting as thermogenics." },
              { title: "Increases metabolism", desc: "Stimulates digestive juices and accelerates thermogenesis, forcing the body to expend energy." },
              { title: "Supports body performance", desc: "Regardless of your initial weight, it will make a difference in your physical performance." },
              { title: "Helps sculpt silhouette", desc: "Contributes to achieving a more defined and proportioned silhouette." }
            ].map((item, index) => (
              <div key={index} className="bg-card p-6 rounded-lg shadow-lg">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground font-semibold">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            FAT BURN ACTIVE INGREDIENTS
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {ingredients.map((ingredient, index) => (
              <div key={index} className="bg-card p-8 rounded-lg shadow-lg border border-border">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-border">
                    <img 
                      src={ingredient.image} 
                      alt={ingredient.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{ingredient.name}</h3>
                    <p className="text-secondary font-bold mb-3">[{ingredient.concentration}]</p>
                    <p className="text-muted-foreground font-semibold">{ingredient.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <a href="https://nplink.net/jnstwrcy" target="_blank" rel="noopener noreferrer">
              <Button variant="fire-secondary" size="lg" className="font-bold">
                See all ingredients on the official page
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Statistics with Pie Chart */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-6 text-center">
          <PieChart 
            percentage={25} 
            title="MORE CALORIES BURNED"
            subtitle="on average during workouts with Fat Burn Active compared to reduction diet alone"
          />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            CUSTOMER OPINIONS CONFIRM THE EFFECTIVENESS OF FAT BURN ACTIVE
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-card p-6 rounded-lg shadow-lg">
                <div className="mb-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-20 h-20 rounded-full mx-auto object-cover"
                  />
                </div>
                <h4 className="font-bold text-lg mb-3 text-center">{testimonial.name}</h4>
                <p className="text-muted-foreground text-sm italic font-semibold">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-gradient-to-r from-black to-gray-900 text-white text-center">
        {/* Urgency Trigger - Top of CTA */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-red-600 via-red-500 to-red-600 border-b-4 border-red-400 p-4 z-10">
          <div className="container mx-auto">
            <div className="flex items-center justify-center space-x-3">
              <span className="text-2xl">⚡</span>
              <span className="text-white font-bold text-xl">EXCLUSIVE OFFER ENDING SOON!</span>
              <span className="text-2xl">⚡</span>
            </div>
            <div className="mt-2">
              <p className="text-yellow-300 font-bold text-lg">⏰ Only 73 units left in stock!</p>
              <p className="text-white/90 text-sm">Secure your transformation before it's too late</p>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-6 pt-16">
          <h2 className="text-4xl font-bold mb-6">
            FAT BURN ACTIVE: THE SCIENTIFICALLY PROVEN FORMULA FOR REAL RESULTS
          </h2>
          
          <p className="text-xl mb-8 max-w-3xl mx-auto font-semibold">
            Stop wasting time and money on untested preparations. 
            Bet on the power of safe ingredients whose effectiveness has been 
            confirmed by scientific research.
          </p>
          <a href="https://nplink.net/jnstwrcy" target="_blank" rel="noopener noreferrer">
            <Button variant="fire-cta" size="lg" className="font-bold animate-button-bounce">
              BUY ON OFFICIAL PAGE
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-300 py-8">
        <div className="container mx-auto px-6">
          {/* Main Footer Content */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-6 lg:space-y-0">
            {/* Logo */}
            <div>
              <h3 className="text-xl font-bold text-white tracking-wide">EAT & BURN ACTIVE</h3>
            </div>
            
            {/* Copyright */}
            <div className="text-right">
              <p className="text-sm text-gray-400">Fat Burn Active © 2025 All rights reserved</p>
            </div>
          </div>
          
          {/* Links */}
          <div className="mt-6 pt-6 border-t border-gray-800">
            <div className="flex flex-wrap justify-center gap-1 text-sm text-gray-400">
              <a href="/programa-parceria" className="hover:text-white transition-colors">Partnership Program</a>
              <span>/</span>
              <a href="/termos-condicoes" className="hover:text-white transition-colors">Terms and Conditions</a>
              <span>/</span>
              <a href="/politica-privacidade" className="hover:text-white transition-colors">Privacy Policy</a>
              <span>/</span>
              <a href="/contatos" className="hover:text-white transition-colors">Contacts</a>
            </div>
          </div>
          
          {/* Disclaimer Text */}
          <div className="mt-6 max-w-4xl mx-auto">
            <p className="text-xs text-gray-500 leading-relaxed text-center">
              The action results from the properties of the product ingredients. Bitter orange promotes fat metabolism and 
              stimulates the reduction of its reserves. Indian nettle, bitter orange, green tea and black pepper contribute to 
              weight control. Green tea helps maintain normal metabolism of carbohydrates and fatty acids. Pantothenic acid 
              contributes to reducing feelings of tiredness and fatigue.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
