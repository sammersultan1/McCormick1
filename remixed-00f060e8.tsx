import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Sparkles } from 'lucide-react';

const TreeNode = ({ node, level = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(level < 2);
  const hasChildren = node.children && node.children.length > 0;
  
  const getBgColor = () => {
    if (node.isNew) return 'bg-gradient-to-r from-amber-500 to-orange-500 text-white';
    switch(level) {
      case 0: return 'bg-red-700 text-white';
      case 1: return 'bg-red-600 text-white';
      case 2: return 'bg-red-500 text-white';
      case 3: return 'bg-red-100 text-red-900';
      default: return 'bg-gray-50 text-gray-800';
    }
  };

  return (
    <div className="ml-4">
      <div 
        className={`flex items-center gap-2 py-2 px-3 rounded-lg mb-2 ${getBgColor()} ${hasChildren ? 'cursor-pointer hover:opacity-90' : ''} transition-all shadow-sm`}
        onClick={() => hasChildren && setIsExpanded(!isExpanded)}
      >
        {hasChildren && (
          <span className="flex-shrink-0">
            {isExpanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
          </span>
        )}
        <span className={`${level === 0 ? 'font-bold text-lg' : level === 1 ? 'font-semibold text-base' : level === 2 ? 'font-medium' : 'font-normal text-sm'}`}>
          {node.name}
        </span>
        {node.isNew && <Sparkles size={16} className="text-yellow-200 ml-1" />}
        {node.note && <span className="text-xs opacity-75 ml-2">({node.note})</span>}
      </div>
      
      {hasChildren && isExpanded && (
        <div className="ml-4 border-l-2 border-red-300 pl-2">
          {node.children.map((child, idx) => (
            <TreeNode key={idx} node={child} level={level + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

const McCormickPortfolioTree = () => {
  const portfolioData = {
    name: "McCormick & Company - North America D2C Portfolio",
    note: "$6.7B Global / Focus: US & Canada Consumer",
    children: [
      {
        name: "McCormick Flagship Brand",
        note: "America's #1 Spice Brand",
        children: [
          {
            name: "Core Herbs & Spices (Individual)",
            children: [
              { name: "Herbs: Basil, Oregano, Thyme, Rosemary, Dill, Parsley, Cilantro, Marjoram, Sage, Tarragon" },
              { name: "Sweet Spices: Cinnamon, Nutmeg, Cardamom, Cloves, Allspice, Ginger, Vanilla" },
              { name: "Savory Spices: Cumin, Coriander, Turmeric, Paprika (Sweet, Smoked, Hungarian)" },
              { name: "Peppers: Black (Ground, Cracked, Whole), White Pepper, Cayenne, Crushed Red, Thai Chili" },
              { name: "Seeds: Sesame, Poppy, Mustard, Celery, Fennel, Caraway" },
              { name: "Specialty: Saffron Threads, Sumac, Za'atar, Ras el Hanout" }
            ]
          },
          {
            name: "McCormick Gourmet Collection",
            note: "72 Premium Flavors, 54 Organic - Redesigned 2025",
            children: [
              { name: "Organic Essentials Bundle: Garlic Powder, Italian Seasoning, Smoked Paprika, Oregano, Thyme, Cardamom" },
              { name: "Premium Origins: Saigon Cinnamon, Madagascar Vanilla, Turkish Bay, Mediterranean Saffron" },
              { name: "Organic Curry Powders: Madras, Yellow, Thai" },
              { name: "Organic Ground Spices: Turmeric, Ginger, Cumin, Coriander, Cayenne" },
              { name: "Organic Herbs: Basil, Oregano, Rosemary, Thyme, Dill" },
              { name: "Specialty Blends: Herbes de Provence, Italian Seasoning, Poultry Seasoning" },
              { name: "Packaging: Gold Screwcap Lids, Burgundy-Gold Labels, Glass Bottles" }
            ]
          },
          {
            name: "McCormick Recipe Mixes & Seasonings",
            children: [
              { name: "Taco & Mexican: Original Taco, Fajita, Enchilada, Burrito, Guacamole" },
              { name: "Italian: Spaghetti Sauce, Pizza Seasoning, Pasta Salad" },
              { name: "American Classics: Chili, Sloppy Joe, Meatloaf" },
              { name: "Cajun & Creole: Blackened, Cajun, Jambalaya" },
              { name: "Asian: Stir Fry, Teriyaki, Sweet & Sour" },
              { name: "Gravy Mixes: Brown, Chicken, Turkey, Beef, Pork, Au Jus" },
              { name: "Salad Dressing Mixes: Ranch, Italian, Caesar" }
            ]
          },
          {
            name: "McCormick Extracts & Baking",
            children: [
              { name: "Pure Extracts: Vanilla, Almond, Lemon, Peppermint, Coconut, Orange" },
              { name: "Imitation Extracts: Butter, Maple, Rum, Banana" },
              { name: "Food Colors: Assorted Colors, Neon, Natural" },
              { name: "Baking Spices: Cinnamon Sugar, Pumpkin Pie Spice, Apple Pie Spice" },
              { name: "Holiday Finishing Sugars (Limited Edition): Chocolate Hazelnut, Spiced Orange, Candy Cane, English Toffee", isNew: true }
            ]
          },
          {
            name: "Flavor Innovations 2024-2025",
            children: [
              { name: "Aji Amarillo Seasoning (2025 Flavor of Year)", isNew: true },
              { name: "Tamarind & Pasilla Chile Seasoning (2024 Flavor of Year)" },
              { name: "Everything Bagel Seasoning" },
              { name: "One (AI-Developed One-Dish Meal Mixes)" }
            ]
          }
        ]
      },
      {
        name: "Grill Mates",
        note: "America's #1 Grilling Brand - 50+ Flavors",
        children: [
          {
            name: "Classic Seasonings & Blends",
            children: [
              { name: "Montreal Steak (Iconic)" },
              { name: "Montreal Steak - 25% Less Sodium" },
              { name: "Montreal Chicken" },
              { name: "Roasted Garlic & Herb" },
              { name: "Brown Sugar Bourbon" },
              { name: "Smokehouse Maple" },
              { name: "Applewood" },
              { name: "Nashville Hot" },
              { name: "Black Garlic Parmesan" }
            ]
          },
          {
            name: "Spicy & Bold Blends",
            children: [
              { name: "Chipotle Pepper" },
              { name: "Fiery Habanero & Roasted Garlic" },
              { name: "Spicy Montreal Steak" },
              { name: "Kickin' Chicken" },
              { name: "Hot Shot Buffalo" }
            ]
          },
          {
            name: "Citrus & Herb Blends",
            children: [
              { name: "Mojito Lime" },
              { name: "Mojito Lime - 25% Less Sodium" },
              { name: "Baja Citrus" },
              { name: "Zesty Herb" },
              { name: "Garden Vegetable" }
            ]
          },
          {
            name: "Regional & Specialty",
            children: [
              { name: "Korean BBQ" },
              { name: "Brazilian Steakhouse" },
              { name: "Memphis Pit" },
              { name: "Mesquite" },
              { name: "Hamburger" },
              { name: "BBQ Seasoning" }
            ]
          },
          {
            name: "Simple & Premium",
            children: [
              { name: "Cracked Black Pepper & Garlic with Sea Salt" },
              { name: "Sea Salt, Garlic & Cracked Black Pepper" },
              { name: "Coarse Ground Black Pepper & Flake Salt" },
              { name: "Garlic Butter & Herbs" }
            ]
          },
          {
            name: "Max The Meat Guy Collection (2024)", isNew: true,
            children: [
              { name: "Max's All Purpose Seasoning (BASE)" },
              { name: "Max's Xtra Coarse Seasoning (BUILD)" },
              { name: "Max's Chimichurri Seasoning (FINISH)" }
            ]
          },
          {
            name: "Marinades (Mix & Wet)",
            children: [
              { name: "Marinade Mixes: Brazilian Steakhouse, Baja Citrus, Zesty Herb, Mesquite, Mojito Lime" },
              { name: "Wet Marinades: Hawaiian Style, Applewood, Brown Sugar Bourbon" }
            ]
          }
        ]
      },
      {
        name: "French's",
        note: "Founded 1904 - America's Favorite Mustard",
        children: [
          {
            name: "Mustards",
            children: [
              { name: "Classic Yellow Mustard (Flagship)" },
              { name: "Stone Ground Dijon" },
              { name: "Spicy Brown" },
              { name: "Honey Mustard" },
              { name: "Yellow with Horseradish" },
              { name: "Sweet & Tangy" },
              { name: "Brown Sugar Bourbon Stone Ground (2020)" },
              { name: "Roasted Garlic Stone Ground (2020)" },
              { name: "Spicy Yellow with Cayenne (2020)" }
            ]
          },
          {
            name: "Condiments & Sauces",
            children: [
              { name: "Tomato Ketchup (Non-GMO, No HFCS)" },
              { name: "Worcestershire Sauce" },
              { name: "BBQ Sauce: Sweet, Classic" },
              { name: "Buffalo Wing Sauce" }
            ]
          },
          {
            name: "Crispy Toppers",
            children: [
              { name: "Crispy Fried Onions (Original)" },
              { name: "Caramelized Crispy Onions (2021)" },
              { name: "Crispy Jalapeños (2021)" },
              { name: "Dill Pickle Crunchy Toppers (2021)" },
              { name: "Red Pepper Crunchy Toppers (2021)" },
              { name: "White Cheddar Crispy Onions" }
            ]
          },
          {
            name: "Snacks & Extensions",
            children: [
              { name: "Classic Yellow Mustard Seasoned Pretzels" },
              { name: "Potato Sticks" }
            ]
          }
        ]
      },
      {
        name: "Frank's RedHot",
        note: "#1 Hot Sauce in US - 100+ Years",
        children: [
          {
            name: "Hot Sauces",
            children: [
              { name: "Original Cayenne Pepper Sauce" },
              { name: "Buffalo Wings Sauce" },
              { name: "XTRA Hot" },
              { name: "Sweet Chili" },
              { name: "Chile 'N Lime" },
              { name: "Thick Cayenne" },
              { name: "Stingin' Honey Garlic" }
            ]
          },
          {
            name: "Dips & Squeeze Sauces",
            children: [
              { name: "Buffalo Ranch Dip" },
              { name: "Buffalo Blue Cheese Dip" },
              { name: "Buffalo Squeeze Sauce" },
              { name: "Original Squeeze Sauce" }
            ]
          },
          {
            name: "Seasonings & Dry Mixes",
            children: [
              { name: "Buffalo Ranch Seasoning" },
              { name: "Buffalo Wing Seasoning" },
              { name: "Dry Rubs & Blends" }
            ]
          }
        ]
      },
      {
        name: "Cholula",
        note: "#1 Mexican Hot Sauce - Largest Expansion 2025",
        children: [
          {
            name: "Hot Sauces (Original Line)",
            children: [
              { name: "Original" },
              { name: "Sweet Habanero" },
              { name: "Green Pepper" },
              { name: "Chipotle" },
              { name: "Chili Lime" },
              { name: "Chili Garlic" }
            ]
          },
          {
            name: "Cooking & Simmer Sauces (2025)", isNew: true,
            children: [
              { name: "Original Taco Cooking Sauce" },
              { name: "Fajita Cooking Sauce" },
              { name: "Carne Asada Cooking Sauce" },
              { name: "Birria Cooking & Simmer Sauce" }
            ]
          },
          {
            name: "Taco Seasoning Mixes",
            children: [
              { name: "Original Taco Seasoning" },
              { name: "Original Fajita Seasoning (2025)", isNew: true },
              { name: "Pork Carnitas Seasoning (2025)", isNew: true }
            ]
          },
          {
            name: "Premium Toppings (2025)", isNew: true,
            children: [
              { name: "Cremosa - Creamy Cilantro Lime" },
              { name: "Cremosa - Chipotle" },
              { name: "Chamoy (Chili-Spiced Condiment)" },
              { name: "Chili Crisp (Salsa Macha-Inspired)" }
            ]
          },
          {
            name: "Salsas",
            children: [
              { name: "Original Salsa" },
              { name: "Hot Salsa (2025)", isNew: true }
            ]
          }
        ]
      },
      {
        name: "OLD BAY",
        note: "Chesapeake Bay Icon Since 1939",
        children: [
          { name: "Classic Seafood Seasoning (18 Herbs & Spices)" },
          { name: "Blackened Seasoning" },
          { name: "30% Less Sodium" },
          { name: "Hot Sauce (Viral D2C Exclusive)" },
          { name: "Co-Branded: Potato Chips, Popcorn, Goldfish Crackers" }
        ]
      },
      {
        name: "Lawry's",
        note: "Founded 1938 - 65th Anniversary Logo",
        children: [
          {
            name: "Seasoned Salts",
            children: [
              { name: "Seasoned Salt (Signature Product)" },
              { name: "Seasoned Salt - 35% Less Sodium" },
              { name: "Garlic Salt" },
              { name: "Garlic Salt - 25% Less Sodium" }
            ]
          },
          {
            name: "New Seasonings (2024)", isNew: true,
            children: [
              { name: "Jerk Seasoning" },
              { name: "Seasoned Cajun" },
              { name: "Salt & Pepper Vinegar" },
              { name: "Hot Garlic Parmesan" }
            ]
          },
          {
            name: "Rubs & Specialty",
            children: [
              { name: "Chipotle Cinnamon Rub" },
              { name: "Herb & Garlic Marinade" },
              { name: "Baja Chipotle Marinade" }
            ]
          },
          {
            name: "Wings & Things",
            children: [
              { name: "Mango Habanero Wings Seasoning" },
              { name: "Sriracha Wings Seasoning" },
              { name: "Spicy Buffalo Wings Seasoning" }
            ]
          }
        ]
      },
      {
        name: "Zatarain's",
        note: "New Orleans Since 1889",
        children: [
          {
            name: "Seafood Boils",
            children: [
              { name: "Crawfish, Shrimp & Crab Boil (Dry)" },
              { name: "Concentrated Liquid Shrimp & Crab Boil" },
              { name: "Extra Spicy Crab Boil" }
            ]
          },
          {
            name: "Rice Mixes",
            children: [
              { name: "Dirty Rice Mix" },
              { name: "Jambalaya Mix" },
              { name: "Red Beans & Rice" },
              { name: "Yellow Rice" },
              { name: "Spanish Rice" },
              { name: "Reduced Sodium Jambalaya" }
            ]
          },
          {
            name: "Seasonings & Specialty",
            children: [
              { name: "Cajun Seasoning" },
              { name: "Blackened Seasoning" },
              { name: "Creole Seasoning" },
              { name: "Fish Fry (Original, Cajun, Seasoned)" },
              { name: "Gumbo File (Ground Sassafras)" },
              { name: "Batter Mixes" }
            ]
          }
        ]
      },
      {
        name: "Stubb's Bar-B-Q",
        note: "Premium BBQ - Texas Roots",
        children: [
          {
            name: "BBQ Sauces",
            children: [
              { name: "Original Bar-B-Q Sauce" },
              { name: "Sweet Heat BBQ Sauce" },
              { name: "Spicy BBQ Sauce" },
              { name: "Hickory Bourbon BBQ Sauce" },
              { name: "Honey Pecan BBQ Sauce" },
              { name: "Smokey Mesquite BBQ Sauce" },
              { name: "Sticky Sweet BBQ Sauce" }
            ]
          },
          {
            name: "Marinades",
            children: [
              { name: "Beef Marinade" },
              { name: "Chicken Marinade" },
              { name: "Pork Marinade" }
            ]
          },
          {
            name: "Rubs & Seasonings",
            children: [
              { name: "Pork Rub" },
              { name: "Chicken Rub" },
              { name: "Beef Rub" },
              { name: "Bar-B-Q Rub" }
            ]
          },
          {
            name: "Cookin' Sauces",
            children: [
              { name: "Hickory Bourbon Cookin' Sauce" },
              { name: "Savory Classic Cookin' Sauce" }
            ]
          }
        ]
      },
      {
        name: "Club House (Canada)",
        note: "Canada's Leading Spice Brand",
        children: [
          { name: "Full Line of Herbs, Spices & Seasonings" },
          { name: "French's Mustard & Ketchup (Canadian Production)" },
          { name: "La Grille Premium Line" },
          { name: "Recipe Mixes & Extracts" }
        ]
      },
      {
        name: "Specialty & Ethnic Brands",
        children: [
          {
            name: "Simply Asia",
            children: [
              { name: "Noodle Bowl Kits" },
              { name: "Broths & Stocks" },
              { name: "Stir Fry Sauces" }
            ]
          },
          {
            name: "Thai Kitchen",
            children: [
              { name: "Curry Pastes (Red, Green, Yellow)" },
              { name: "Coconut Milk" },
              { name: "Rice Noodles" },
              { name: "Meal Kits" },
              { name: "Fish Sauce & Soy Sauce" }
            ]
          },
          {
            name: "Gourmet Garden",
            children: [
              { name: "Herb Pastes in Tubes: Basil, Cilantro, Garlic, Ginger" },
              { name: "Spice Blends in Tubes" },
              { name: "Lightly Dried Herbs" }
            ]
          }
        ]
      }
    ]
  };

  return (
    <div className="w-full min-h-screen overflow-auto bg-gradient-to-br from-red-50 via-orange-50 to-amber-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl p-6">
          <div className="mb-6 border-b pb-4">
            <h1 className="text-3xl font-bold text-red-800 mb-2">McCormick & Company</h1>
            <h2 className="text-xl font-semibold text-red-600 mb-3">North America Direct-to-Consumer Product Portfolio</h2>
            <p className="text-gray-600 mb-2">Comprehensive catalog of all consumer brands and products available in US & Canada retail and e-commerce channels</p>
            <div className="flex items-center gap-4 text-sm mt-3">
              <div className="flex items-center gap-2 px-3 py-1 bg-amber-100 rounded-full">
                <Sparkles size={16} className="text-amber-600" />
                <span className="text-amber-800 font-medium">New 2024-2025 Products</span>
              </div>
              <p className="text-gray-500">Click items with arrows to expand/collapse • Updated November 2025</p>
            </div>
          </div>
          
          <div className="bg-gray-50 rounded-lg p-4 max-h-[700px] overflow-y-auto">
            <TreeNode node={portfolioData} />
          </div>
          
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div className="bg-red-700 text-white p-3 rounded-lg">
              <div className="font-semibold">Corporate</div>
              <div className="text-xs opacity-90">McCormick & Co.</div>
            </div>
            <div className="bg-red-600 text-white p-3 rounded-lg">
              <div className="font-semibold">Brand Families</div>
              <div className="text-xs opacity-90">11 Major Brands</div>
            </div>
            <div className="bg-red-500 text-white p-3 rounded-lg">
              <div className="font-semibold">Product Lines</div>
              <div className="text-xs opacity-90">Categories & Series</div>
            </div>
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-3 rounded-lg">
              <div className="font-semibold flex items-center gap-1">
                <Sparkles size={14} />
                2024-25 Launch
              </div>
              <div className="text-xs opacity-90">Latest Innovations</div>
            </div>
          </div>
          
          <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">Portfolio Highlights:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• <strong>Grill Mates:</strong> 50+ grilling flavors including new Max The Meat Guy collection</li>
              <li>• <strong>Cholula:</strong> Massive 2025 expansion with 11 new products (cooking sauces, cremosa, chili crisp)</li>
              <li>• <strong>McCormick Gourmet:</strong> 72 flavors with 54 certified organic, redesigned packaging 2025</li>
              <li>• <strong>Flavor of Year:</strong> Aji Amarillo (2025), Tamarind (2024)</li>
              <li>• <strong>Regional Specialists:</strong> OLD BAY (Mid-Atlantic), Zatarain's (Louisiana), Lawry's (California)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default McCormickPortfolioTree;