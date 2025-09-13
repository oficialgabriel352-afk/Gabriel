import React from 'react';
import chartImage from '@/assets/chart.png';

interface PieChartProps {
  percentage: number;
  title: string;
  subtitle: string;
}

const PieChart: React.FC<PieChartProps> = ({ percentage, title, subtitle }) => {
  return (
    <div className="w-full py-12">
      {/* Modern Chart Image */}
      <div className="w-full mb-8 flex justify-center">
        <img 
          src={chartImage} 
          alt="Comparativo de queima de calorias: Dieta de redução vs Dieta + Fat Burn Active"
          className="w-3/4 max-w-2xl h-auto object-contain rounded-2xl border-2 border-border/20 shadow-2xl hover:shadow-primary/20 transition-all duration-300"
        />
      </div>

      {/* Clear and Readable Text */}
      <div className="text-center space-y-3">
        <h3 className="text-3xl font-bold text-foreground uppercase tracking-wide leading-tight">
          {percentage}% A MAIS DE {title}
        </h3>
        <p className="text-xl text-muted-foreground leading-relaxed">
          {subtitle}
        </p>
      </div>
    </div>
  );
};

export default PieChart;