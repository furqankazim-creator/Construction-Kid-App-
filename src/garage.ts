type Model = [name: string, type: string, spottingClue: string];
type Family = {
  id: string;
  name: string;
  art: string;
  summary: string;
  buddy: string;
  models: Model[];
};

export const garageFamilies: Family[] = [
  {
    id:'sedans', name:'Sedans', art:'sedan', buddy:'sedan',
    summary:'Compare compact, family, and luxury cars with separate trunks.',
    models:[
      ['Toyota Corolla Sedan','Compact sedan','Look for four side doors and a separate trunk lid behind the rear window.'],
      ['Toyota Camry','Family sedan','The cabin stretches over two rows of seats, with a separate trunk behind them.'],
      ['Honda Civic Sedan','Compact sedan','Follow the sloping rear window down to the trunk lid.'],
      ['Honda Accord','Family sedan','Look for the long side windows and long rear doors.'],
      ['Hyundai Elantra','Compact sedan','Creases in the side panels form sharp angles across the doors.'],
      ['Kia K5','Family sedan','The low roof slopes toward the trunk, where the rear window stays in place as the lid opens.'],
      ['Nissan Sentra','Compact sedan','Look for the trunk seam between the rear lights and bumper.'],
      ['Volkswagen Jetta','Compact sedan','Compare the nearly flat trunk deck with the taller passenger cabin.'],
      ['Mazda3 Sedan','Compact sedan','Find where the curved rear window meets the short trunk deck.'],
      ['BMW 3 Series Sedan','Sport sedan','Look for the two adjoining grille openings up front and four passenger doors.'],
      ['Mercedes-Benz C-Class Sedan','Luxury sedan','Find the three-pointed star and trace the roof down to a separate trunk.'],
      ['Lexus ES','Luxury sedan','Look for the long rear passenger doors and the trunk lid behind the glass.'],
    ],
  },
  {
    id:'sports', name:'Sports Cars', art:'sports-coupe', buddy:'sports-coupe',
    summary:'Spot the shapes and parts that make each sports car different.',
    models:[
      ['Lamborghini Revuelto','Hybrid supercar','Spot the Y-shaped lights and the doors that swing upward. A V12 and electric motors power the car.'],
      ['Lamborghini Huracán STO','Track-focused coupe','Find the tall wing at the back and the scoop above the roof that feeds air toward the engine.'],
      ['McLaren 750S','Mid-engine supercar','Look for the upward-opening doors and the large air intakes ahead of the rear wheels.'],
      ['McLaren Artura','Hybrid supercar','Find the vents behind the doors. A V6 engine and an electric motor work together.'],
      ['Ferrari 296 GTB','Plug-in hybrid sports car','Look for the small rear window above the V6 engine. Its battery can also recharge from a plug.'],
      ['Ferrari Roma','Grand tourer','Compare its long hood with the short cabin. The engine sits in front of the seats.'],
      ['Porsche 911 GT3','Rear-engine sports car','Look for round headlights and the large rear wing. The engine sits behind the rear axle.'],
      ['Chevrolet Corvette Stingray','Mid-engine sports car','The big vents behind the doors send air toward the engine behind the seats.'],
      ['Nissan GT-R','All-wheel-drive sports car','Look for four round tail lights. The drivetrain can send power to both axles.'],
      ['Audi R8 V10','Mid-engine sports car','Find the contrasting side panels and air intakes behind the doors.'],
      ['Aston Martin Vantage','Front-engine sports car','A long hood covers the engine and a wide grille lets cooling air in.'],
      ['Lotus Emira','Mid-engine sports car','Spot the air openings behind the doors and the low roof over two seats.'],
    ],
  },
  {
    id:'suvs', name:'SUVs', art:'suv', buddy:'suv',
    summary:'Compare city crossovers, family SUVs, and off-road vehicles.',
    models:[
      ['Toyota RAV4','Compact crossover','Spot the tall rear door that lifts to open the cargo area.'],
      ['Honda CR-V','Compact crossover','Look for the rear lights that extend up beside the back window.'],
      ['Hyundai Tucson','Compact crossover','The front lights blend into the grille on versions with hidden daytime lights.'],
      ['Kia Telluride','Three-row SUV','Try counting the rows of seats through its long side windows.'],
      ['Toyota Highlander','Three-row SUV','Look for the rearmost side window beside the third row.'],
      ['Ford Explorer','Three-row SUV','The long roof covers passenger seats and cargo space.'],
      ['Chevrolet Suburban','Extended-length SUV','Compare the long body behind the back wheels with a shorter SUV.'],
      ['Jeep Wrangler','Off-road SUV','Find the seven grille slots and the spare wheel mounted on the back.'],
      ['Ford Bronco','Off-road SUV','Spot the round headlamps and the spare wheel behind the cabin.'],
      ['Land Rover Defender 110','Off-road SUV','Look for the upright cabin and the spare wheel on the rear door.'],
      ['Mercedes-Benz G-Class','Off-road SUV','Look for flat body panels and an almost upright windshield.'],
      ['Lamborghini Urus','Sport SUV','The roof slopes down toward the liftgate while the body sits higher than a sports coupe.'],
    ],
  },
  {
    id:'hybrids', name:'Hybrids', art:'hybrid', buddy:'hybrid',
    summary:'These vehicles combine a fuel engine with an electric motor.',
    models:[
      ['Toyota Prius','Hybrid liftback','Look at the sloping rear glass. It lifts with the hatch to open the cargo space.'],
      ['Toyota Prius Plug-in Hybrid','Plug-in hybrid liftback','Look for a charging flap as well as a fuel filler. A plug can charge the battery.'],
      ['Toyota Camry Hybrid','Hybrid sedan','A separate trunk holds bags. The electric motor can help the car pull away.'],
      ['Toyota RAV4 Hybrid','Hybrid SUV','The tall liftgate opens the cargo area. Braking can put some energy back into the battery.'],
      ['Toyota Highlander Hybrid','Three-row hybrid SUV','Count the seat rows. An electric motor helps the fuel engine move the large SUV.'],
      ['Toyota Sienna','Hybrid minivan','Find the sliding doors. A fuel engine and electric motor help move the van.'],
      ['Honda Accord Hybrid','Hybrid sedan','The car has a separate trunk and can use its electric motor to move at low speeds.'],
      ['Honda Civic Hybrid Sedan','Hybrid compact sedan','The hybrid drive fits inside the same four-door sedan shape.'],
      ['Honda CR-V Hybrid','Hybrid crossover','Find the rear liftgate. Its electric motor can help when the vehicle pulls away.'],
      ['Hyundai Tucson Hybrid','Hybrid crossover','A fuel engine and electric motor work together underneath the tall crossover body.'],
      ['Ford Maverick Hybrid','Hybrid pickup','Spot the open bed behind the cab. The hybrid system helps move the truck and its cargo.'],
      ['Chrysler Pacifica Plug-in Hybrid','Plug-in hybrid minivan','Find sliding side doors and a charging port. It can drive on battery power for part of a trip.'],
    ],
  },
  {
    id:'police', name:'Police Vehicles', art:'police_suv', buddy:'police',
    summary:'Explore real fleet models, including cars, pickups, SUVs, and motorcycles.',
    models:[
      ['Ford Police Interceptor Utility','Patrol SUV','The tall rear cargo space can carry cones and other equipment.'],
      ['Dodge Charger Pursuit','Patrol sedan','A separate trunk under the back window gives officers room for equipment.'],
      ['Chevrolet Tahoe PPV','Patrol SUV','The large rear liftgate gives access to gear carried behind the seats.'],
      ['Dodge Durango Pursuit','Patrol SUV','Look for the tall cabin and large rear cargo door.'],
      ['Ford F-150 Police Responder','Police pickup','The open bed can hold larger supplies, such as cones or roadside equipment.'],
      ['Chevrolet Silverado PPV','Police pickup','Compare the open bed with the enclosed cargo space of a police SUV.'],
      ['Chevrolet Blazer EV PPV','Electric patrol SUV','Look for the charging port. A battery supplies power to its electric motors.'],
      ['Ford F-150 Lightning Pro SSV','Electric police pickup','It has a pickup bed and a covered storage compartment under the front hood.'],
      ['Ford Crown Victoria Police Interceptor','Classic patrol sedan','The long trunk and separate passenger cabin are clues to its sedan shape.'],
      ['Ford Police Interceptor Sedan','Patrol sedan','Spot this Taurus-based model by its four side doors and separate trunk.'],
      ['BMW R 1300 RT-P','Police motorcycle','The windshield shelters the rider, while side cases hold gear.'],
      ['Harley-Davidson Road Glide Police','Police motorcycle','Look for the large front fairing and storage cases on either side of the rear wheel.'],
    ],
  },
  {
    id:'body-styles', name:'More Car Styles', art:'car', buddy:'car',
    summary:'Use roofs, doors, and cargo spaces to identify other real vehicle shapes.',
    models:[
      ['Volkswagen Golf GTI','Sport hatchback','The whole rear door lifts with the glass so you can reach the cargo area.'],
      ['MINI Cooper 2 Door','Small hatchback','Spot the short body, round headlights, and rear hatch.'],
      ['Honda Civic Hatchback','Hatchback','Compare its large lifting rear door with the Civic Sedan’s trunk lid.'],
      ['Subaru Outback','Raised wagon','The long roof covers the cargo area and roof rails can hold a rack.'],
      ['Volvo V60 Cross Country','Raised wagon','The roof stretches over a long cargo space behind the back seats.'],
      ['Audi RS 6 Avant','Sport wagon','Spot the long roofline and wide rear door on this sporty wagon.'],
      ['Toyota GR86','Sports coupe','Look for two long side doors and a fixed roof over the cabin.'],
      ['Ford Mustang Convertible','Convertible','The fabric roof folds away to open the cabin to the air.'],
      ['Mazda MX-5 Miata','Roadster','Count two seats and look for the roof that opens behind them.'],
      ['Honda Odyssey','Minivan','Look for the track that guides each sliding side door along the body.'],
      ['Kia Carnival','Minivan','The rear side doors slide back to let people reach the second and third rows.'],
      ['Ford Ranger','Pickup','Find the open bed behind the cab and the tailgate that folds down for loading.'],
    ],
  },
];
