# Rooftop Rainwater Harvesting System Web Application

A comprehensive web application designed to help users calculate, plan, monitor, and analyze rooftop rainwater harvesting systems.

## Features

### 🧮 Rainwater Collection Calculator
- Calculate annual, monthly, and daily rainwater collection potential
- Factor in roof area, rainfall data, collection efficiency, and roof material
- Estimate water value savings
- Account for different roof types (metal, tile, asphalt, concrete)

### 🛠️ System Planning Tool
- Design complete rainwater harvesting systems
- Calculate required storage capacity based on usage goals
- Recommend tank configurations, filtration systems, and pumps
- Generate maintenance schedules
- System efficiency analysis

### 📊 System Monitoring Dashboard
- Real-time water level tracking with visual tank display
- Daily collection and usage statistics
- Water quality indicators (pH, turbidity, filter status)
- Historical data tracking
- Alert system for maintenance and system issues

### 💰 Cost-Benefit Analysis
- Calculate Return on Investment (ROI)
- Net Present Value (NPV) and Internal Rate of Return (IRR) analysis
- 20-year lifecycle cost analysis
- Environmental impact assessment
- Financial recommendations

## Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Modern responsive design with CSS Grid and Flexbox
- **Icons**: Font Awesome 6.0
- **Storage**: Browser localStorage for data persistence
- **Architecture**: Modular JavaScript with separate files for each feature

## File Structure

```
rainwater-harvesting-app/
├── index.html              # Main application HTML
├── css/
│   └── styles.css          # Complete CSS styling
├── js/
│   ├── app.js             # Main application logic and navigation
│   ├── calculator.js      # Rainwater calculation module
│   ├── planner.js         # System planning functionality
│   ├── monitor.js         # Monitoring dashboard
│   └── analysis.js        # Cost-benefit analysis
└── assets/                # Assets directory (for future images/icons)
```

## Getting Started

1. **Clone or download** the project files to your local machine
2. **Open** `index.html` in a modern web browser
3. **Start calculating** your rainwater harvesting potential!

### Browser Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- Local storage support

## How to Use

### 1. Rainwater Calculator
1. Enter your roof area in square feet
2. Input annual rainfall data for your location
3. Select collection efficiency and roof material
4. Click "Calculate Collection" to see results

### 2. System Planner
1. Enter your daily water usage requirements
2. Set storage goals (days of supply)
3. Choose system type (basic, filtered, or potable)
4. Click "Plan System" for recommendations

### 3. Monitoring Dashboard
- View real-time system status (simulated data)
- Monitor water levels, daily collection, and usage
- Check water quality indicators
- Review system alerts

### 4. Cost Analysis
1. Enter system costs and maintenance expenses
2. Input local water pricing
3. Click "Calculate ROI" for detailed financial analysis

## Key Calculations

### Rainwater Collection Formula
```
Annual Collection = Roof Area × Annual Rainfall × Efficiency × 0.623
```
Where 0.623 is the conversion factor from sq ft × inches to gallons.

### Efficiency Factors
- **Collection Efficiency**: User-selected (50-80%)
- **Roof Material Factors**:
  - Metal: 90%
  - Tile: 80%
  - Asphalt: 70%
  - Concrete: 75%

### Financial Analysis
- **Simple Payback**: Initial Cost ÷ (Annual Savings - Annual Maintenance)
- **NPV**: Calculated over 20-year system lifespan with 5% discount rate
- **IRR**: Internal Rate of Return using iterative calculation method

## Features in Detail

### System Components Database
The application includes specifications for:
- **Storage Tanks**: Multiple sizes from 500 to 5,000 gallons
- **Filtration Systems**: Basic leaf filters to UV sterilization
- **Pump Systems**: Gravity-fed to high-pressure pumps
- **Cost Estimates**: Realistic pricing for all components

### Environmental Benefits Tracking
- Water conservation metrics
- Energy savings calculations
- CO₂ reduction estimates
- Stormwater management benefits
- Ecosystem service valuation

### Data Persistence
- Automatic saving of calculations and settings
- Export functionality for all data
- Local storage for user preferences
- Multi-tab synchronization

## Responsive Design

The application is fully responsive and works on:
- Desktop computers (optimized for 1200px+ screens)
- Tablets (adaptive layout for 768px+ screens)
- Mobile phones (single-column layout for smaller screens)

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## Future Enhancements

Potential additions for future versions:
- Weather API integration for real-time rainfall data
- IoT sensor integration for actual monitoring
- User account system with cloud storage
- Advanced reporting and data visualization
- Mobile app companion
- Integration with local water utility pricing

## Contributing

This is an open-source educational project. Feel free to:
- Report bugs or issues
- Suggest new features
- Submit pull requests
- Use as a learning resource

## License

This project is created for educational purposes. Feel free to use, modify, and distribute as needed.

## Support

For questions or issues:
1. Check the browser console for error messages
2. Ensure JavaScript is enabled
3. Try refreshing the page and clearing browser cache
4. Use the "Clear All Data" function to reset the application

---

**Built with 💧 for sustainable water management**