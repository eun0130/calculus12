/* Science textbooks: for each subject a path from the basics to university, in stages.
   Stage f = Foundations (earlier grades), g = Grade 12 (BC curriculum), u1/u2/u3 = university milestones.
   Grade 12 plans follow the BC curriculum content standards (curriculum.gov.bc.ca, read 2026-12-24; docs/science-plan.md).
   Each chapter: [title, why it matters, [episodes]]. Each stage ends in a milestone: [name, [what you can do]].
   Chapter file: ../book/<subject id><prefix><n>.html, prefix '' for Grade 12, 'f' for Foundations, 'u' for university
   (numbered on across the three university stages): phys7.html, physf3.html, physu12.html. */
const STAGE={f:'Foundations',g:'Grade 12',u1:'Uni part 1',u2:'Uni part 2',u3:'Uni part 3'};
const SUBJ=[
{id:'phys',n:'Physics 12',c:'#2f7de1',hook:'Why does a roller coaster pin you to your seat? How does a phone charge with no plug?',st:[
 {k:'f',sub:'Physics 11 and earlier: start here if physics feels new',ch:[
  ['Measurement','Physics is numbers with units.',['SI units and prefixes','Scientific notation','Significant figures','Converting units']],
  ['Vectors','Direction matters: 5 km north is not 5 km south.',['Scalar or vector?','Adding vectors by drawing','Components with sin and cos','Adding by components']],
  ['Motion in a line','Describe any trip with three words.',['Distance and displacement','Speed and velocity','Acceleration','Motion graphs']],
  ['Equations of motion','Predict where a car stops.',['The four motion equations','Free fall','A problem-solving routine']],
  ['Forces and Newton\'s laws','Why seatbelts work.',['Newton\'s three laws','Free-body diagrams','Weight, normal force, tension','Friction']],
  ['Work, energy and power','The one idea that solves most problems.',['Work','Kinetic and potential energy','Conservation of energy','Power and efficiency']],
  ['Waves','Sound, light and earthquakes are waves.',['Wave words','Wave speed','Sound and light basics']],
  ['Electric circuits','Every gadget you own.',['Charge and current','Voltage and resistance','Ohm\'s law','Series and parallel']]],
  ms:['Milestone 1: ready for Physics 12',['Solve motion problems with the four equations','Draw free-body diagrams and use F = ma','Use conservation of energy','Work with vectors in components']]},
 {k:'g',sub:'BC Physics 12',ch:[
  ['Graphs: the physicist\'s tool','Every later chapter reads a law from a graph.',['Linear, inverse and squared graphs','Straightening a curve','Slope with units and sig figs','Area under the curve']],
  ['Frames of reference','Speed depends on who is watching.',['What a frame of reference is','Relative motion in a line','Boats crossing a river','Planes in a crosswind']],
  ['Special relativity','GPS satellites must correct for it every day.',['The two postulates','Time dilation','Length contraction','Mass, energy and the speed limit c']],
  ['Momentum and impulse','Airbags and helmets are impulse machines.',['Momentum p = mv','Impulse and Newton\'s second law','Area under a force–time graph','Conservation in a closed system']],
  ['Collisions','Crash investigators rebuild accidents from momentum.',['Elastic and inelastic','Completely inelastic: sticking together','Collisions in 2D','The ballistic pendulum']],
  ['Equilibrium and torque','Bridges, cranes and a canoe paddle stay balanced.',['Forces that add to zero','Torque: a turning push','Centre of gravity','Ladders, beams and First Peoples tools']],
  ['Circular motion','Every turn in a car needs a centripetal force.',['Centripetal acceleration','What force pulls inward?','Horizontal circles','Vertical loops and apparent weight']],
  ['Gravitation and orbits','How satellites stay up and rockets get away.',['Newton\'s law of gravitation','The gravitational field','Gravitational potential energy','Orbits and escape speed']],
  ['Electric force and field','Lightning, printers and your nerves run on charge.',['Coulomb\'s law','Forces from several charges','The electric field','Parallel plates']],
  ['Electric potential','Why a 9 V battery pushes charge.',['Electric potential energy','Potential and voltage','Energy of a moving charge','CRTs, mass spectrometers, accelerators']],
  ['Magnetism','Motors, MRI and the Northern Lights.',['Magnetic fields of magnets and wires','Force on a moving charge','Force on a wire','Solenoids and right-hand rules']],
  ['Electromagnetic induction','Every power plant and wireless charger.',['Magnetic flux','Faraday\'s law','Lenz\'s law','Generators, motors and transformers']],
  ['Course review','Walk into the final ready.',['Mechanics review','Fields review','Mixed exam practice']]],
  ms:['Milestone 2: Physics 12 complete',['Solve momentum, circular motion and orbit problems','Use electric, gravitational and magnetic fields','Explain induction and relativity in words and numbers']]},
 {k:'u1',sub:'First-year mechanics with calculus (needs Calculus 12 derivatives and integrals)',ch:[
  ['Motion with calculus','Velocity is a derivative, distance an integral.',['v = dx/dt and a = dv/dt','Motion from a graph of a(t)','Projectiles in 2D']],
  ['Newton\'s laws in depth','Pulleys, ramps and air drag.',['Systems of blocks','Inclines and pulleys','Drag and terminal speed']],
  ['Work and energy with integrals','Springs and changing forces.',['Work as an integral','Spring energy','Energy diagrams']],
  ['Systems and centre of mass','Why a high jumper bends over the bar.',['Centre of mass','Rockets and changing mass']],
  ['Rotation','Wheels, flywheels and figure skaters.',['Angular motion','Moment of inertia','Torque and τ = Iα','Rolling']],
  ['Angular momentum','Why a spinning top stays up.',['L = Iω','Conservation of angular momentum']],
  ['Oscillations','Springs, pendulums and bridges that sway.',['Simple harmonic motion','Pendulums','Damping and resonance']],
  ['Gravitation and Kepler','Planets, moons and tides.',['Kepler\'s laws','Orbital energy']]],
  ms:['Milestone 3: first-year mechanics',['Use calculus in motion and work problems','Solve rotation and angular momentum problems','Model oscillations']]},
 {k:'u2',sub:'First-year electricity and magnetism',ch:[
  ['Gauss\'s law','Fields from symmetry in one line.',['Electric flux','Gauss\'s law','Spheres, wires and sheets']],
  ['Potential and capacitance','How a camera flash stores energy.',['Potential from a field','Capacitors','Energy in a capacitor']],
  ['DC circuits','Kirchhoff\'s rules and charging capacitors.',['Kirchhoff\'s rules','RC circuits']],
  ['Magnetic fields from currents','How an MRI magnet is built.',['Biot–Savart law','Ampère\'s law']],
  ['Induction and AC','The grid that powers your house.',['Inductance','AC circuits','Maxwell\'s equations: the big picture']]],
  ms:['Milestone 4: first-year E&M',['Use Gauss\'s and Ampère\'s laws','Solve circuits with Kirchhoff\'s rules','Explain AC and induction']]},
 {k:'u3',sub:'Second year: waves, heat and modern physics',ch:[
  ['Waves and sound','Music, ultrasound and earthquakes.',['The wave equation','Standing waves','Doppler effect']],
  ['Optics','Glasses, cameras and rainbows.',['Reflection and refraction','Lenses','Interference and diffraction']],
  ['Thermodynamics','Engines, fridges and why heat flows one way.',['Temperature and heat','The first law','Entropy and the second law']],
  ['Modern physics','Light as particles, electrons as waves.',['Photoelectric effect','Atoms and spectra','Quantum ideas']]],
  ms:['Milestone 5: ready for upper-year physics',['Analyse waves and optics','Use the laws of thermodynamics','Explain the key ideas of quantum physics']]}]},
{id:'chem',n:'Chemistry 12',c:'#e0763a',hook:'Why does a fridge slow food from going bad? Why does a battery die?',st:[
 {k:'f',sub:'Chemistry 11 and earlier: start here if chemistry feels new',ch:[
  ['Matter','What everything is made of.',['States and properties','Pure substances and mixtures','Physical and chemical change']],
  ['Atoms and the periodic table','The map of all elements.',['Protons, neutrons, electrons','Isotopes','Periodic trends']],
  ['Bonding and naming','Why salt and sugar behave so differently.',['Ions','Ionic and covalent bonds','Lewis structures','Naming compounds']],
  ['The mole','Counting atoms by weighing.',['Avogadro\'s number','Molar mass','Grams, moles, particles']],
  ['Chemical reactions','Atoms rearrange; mass stays.',['Balancing equations','Reaction types','Predicting products']],
  ['Stoichiometry','How much product a recipe makes.',['Mole ratios','Limiting reactant','Percent yield']],
  ['Solutions','From sports drinks to medicine doses.',['Solutes and solvents','Molarity','Dilution']],
  ['Organic chemistry basics','Fuels, plastics and the molecules of life.',['Carbon chains','Functional groups','Naming simple organics']]],
  ms:['Milestone 1: ready for Chemistry 12',['Convert between grams, moles and particles','Balance equations and do stoichiometry','Work with molarity']]},
 {k:'g',sub:'BC Chemistry 12',ch:[
  ['Reaction rates','Cooking, rusting and medicine all depend on speed.',['Measuring rate','Factors that change rate','Controlling rate']],
  ['Collision theory','Particles must hit hard and the right way round.',['Collision geometry','Activation energy','Potential energy diagrams','Enthalpy ΔH']],
  ['Mechanisms and catalysts','Car exhausts and your body use catalysts.',['Steps of a reaction','The slow step','Catalysts and the ozone layer']],
  ['Dynamic equilibrium','A reaction that runs both ways at once.',['Reversible reactions','Le Châtelier\'s principle','Temperature, pressure, catalysts','Haber process and hemoglobin']],
  ['The equilibrium constant','Predict how far a reaction goes.',['Writing Keq','Solids and liquids','ICE tables','What changes Keq']],
  ['Solubility','Kidney stones and hard water.',['Saturated solutions','Ksp','Will a precipitate form?']],
  ['Acids and bases','Stomach acid, soap and swimming pools.',['Strong and weak','The acid table','Water and Kw','pH and pOH']],
  ['Weak acids, salts and buffers','Your blood stays at pH 7.4.',['Ka and Kb','Salts that are acidic or basic','Amphiprotic ions','Buffers and acid rain']],
  ['Titration','Finding an unknown concentration.',['Equivalence point','Titration curves','Indicators']],
  ['Oxidation and reduction','Rust, bleach and photosynthesis.',['Oxidation numbers','Half-reactions','Balancing redox']],
  ['Electrochemistry','Batteries, fuel cells and gold plating.',['Electrochemical cells','Cell voltage E°','Electrolytic cells','Corrosion and protection']],
  ['Course review','Walk into the final ready.',['Rates and equilibrium review','Acids, bases and redox review','Mixed exam practice']]],
  ms:['Milestone 2: Chemistry 12 complete',['Solve Keq, Ksp and pH problems','Predict equilibrium shifts','Balance redox and use cell voltages']]},
 {k:'u1',sub:'General chemistry 1',ch:[
  ['Atoms and quantum numbers','Why the periodic table has its shape.',['Light and energy levels','Quantum numbers','Electron configurations']],
  ['Bonding and shape','Why water is bent and CO₂ is straight.',['VSEPR shapes','Polarity','Hybrid orbitals']],
  ['Forces between molecules','Why ice floats.',['Intermolecular forces','Boiling points and solubility']],
  ['Gases','Balloons, tyres and scuba tanks.',['Gas laws','Ideal gas law','Kinetic theory']],
  ['Thermochemistry','Energy from food and fuel.',['Enthalpy','Calorimetry','Hess\'s law']]],
  ms:['Milestone 3: general chemistry 1',['Write electron configurations','Predict shape and polarity','Solve gas and enthalpy problems']]},
 {k:'u2',sub:'General chemistry 2',ch:[
  ['Rate laws','How fast medicine leaves the body.',['Rate laws and orders','Integrated rate laws','Half-life']],
  ['Thermodynamics','Why some reactions happen by themselves.',['Entropy','Gibbs free energy','ΔG and K']],
  ['Electrochemistry in depth','Battery voltage as it runs down.',['ΔG and E°','The Nernst equation']],
  ['Nuclear chemistry','Medical isotopes and carbon dating.',['Decay types','Half-life and dating']]],
  ms:['Milestone 4: general chemistry 2',['Use rate laws and half-lives','Predict spontaneity with ΔG','Use the Nernst equation']]},
 {k:'u3',sub:'Organic chemistry',ch:[
  ['Structure and isomers','Same atoms, different molecules.',['Drawing organic structures','Isomers','Stereochemistry']],
  ['Reaction mechanisms','Following the arrows.',['Nucleophiles and electrophiles','SN1 and SN2','E1 and E2']],
  ['Functional group reactions','Making medicines step by step.',['Alkenes','Alcohols','Carbonyls']],
  ['Spectroscopy','How chemists see molecules.',['IR spectra','NMR spectra']]],
  ms:['Milestone 5: ready for upper-year chemistry',['Draw mechanisms with curved arrows','Plan a short synthesis','Read IR and NMR spectra']]}]},
{id:'anat',n:'Anatomy & Physiology 12',c:'#d6456e',hook:'How does your body stay at 37 °C in a snowstorm?',st:[
 {k:'f',sub:'Life Sciences 11 and earlier: start here if biology feels new',ch:[
  ['Cells','The smallest living units.',['Cell theory','Organelles','Plant and animal cells','Microscopes']],
  ['Cell division','How one cell becomes trillions.',['Mitosis','Meiosis','Cancer: division out of control']],
  ['Chemistry for biology','Atoms, bonds and pH in living things.',['Atoms and bonds','Water','pH']],
  ['Living things','From bacteria to blue whales.',['Classification','Viruses and bacteria']],
  ['A tour of the body','Eleven systems on one page.',['Levels of organization','The body systems']],
  ['Biology as a science','How we test ideas about life.',['Variables and controls','Reading data and graphs']]],
  ms:['Milestone 1: ready for Anatomy & Physiology 12',['Name organelles and their jobs','Explain mitosis and meiosis','Read a biology experiment']]},
 {k:'g',sub:'BC Anatomy & Physiology 12',ch:[
  ['Molecules of life','Everything you eat is one of four molecule families.',['Water, acids, bases, buffers','Building up and breaking down','Carbohydrates, lipids, proteins, nucleic acids, ATP']],
  ['Metabolism and enzymes','Why a fever can be dangerous.',['Anabolism and catabolism','How enzymes work','Turning enzymes on and off']],
  ['Cell membranes and transport','How medicine gets into a cell.',['The plasma membrane','Diffusion and osmosis','Active transport, endo- and exocytosis']],
  ['DNA','The instruction book in every cell.',['DNA structure','Replication']],
  ['Protein synthesis','From a gene to a working protein.',['Transcription','Translation','Proteins at work']],
  ['Genomics and biotechnology','Personal genomics and gene therapy.',['The Human Genome Project','Recombinant DNA and GMOs','Cloning and ethics']],
  ['Homeostasis','The body\'s thermostat.',['Levels of organization','Negative feedback','Positive feedback']],
  ['Nervous and endocrine systems','Fast messages and slow messages.',['Neurons and signals','The brain and reflexes','Hormones']],
  ['Digestive system','From pizza to fuel.',['The digestive tract','Enzymes of digestion','Absorption and the liver']],
  ['Heart, blood and immunity','A pump, pipes and an army.',['The heart','Blood vessels and blood','Lymphatic and immune systems']],
  ['Breathing and the kidneys','Gas exchange and cleaning the blood.',['Respiratory system','Urinary system','Water and salt balance']],
  ['Reproduction, lifestyle and disease','Healthy choices and what goes wrong.',['Reproductive systems','Lifestyle and health','Disease as broken homeostasis','A holistic view of health']],
  ['Course review','Walk into the final ready.',['Cells and molecules review','Body systems review','Mixed exam practice']]],
  ms:['Milestone 2: Anatomy & Physiology 12 complete',['Explain homeostasis with feedback loops','Describe every organ system','Trace a gene to a protein']]},
 {k:'u1',sub:'First-year biology',ch:[
  ['Cell biology','The cell as a busy city.',['Membranes and signalling','The cytoskeleton','The cell cycle']],
  ['Energy in cells','Where your energy really comes from.',['Cellular respiration','Photosynthesis']],
  ['Genetics','From Mendel to molecules.',['Mendel\'s laws','Linkage','Gene regulation']],
  ['Evolution','Why there are so many species.',['Natural selection','Population genetics']]],
  ms:['Milestone 3: first-year biology',['Explain respiration step by step','Solve genetics crosses','Explain evolution with evidence']]},
 {k:'u2',sub:'Human physiology',ch:[
  ['Nerves and muscles','How a thought becomes a movement.',['Action potentials','Synapses','Muscle contraction']],
  ['Heart and circulation','Blood pressure and heart beats.',['The cardiac cycle','Blood pressure control']],
  ['Lungs and kidneys','Breathing and filtering.',['Gas exchange','Kidney function']],
  ['Hormones and immunity','Messengers and defenders.',['Endocrine control','Immune responses','Vaccines']]],
  ms:['Milestone 4: human physiology',['Explain nerve and muscle signals','Explain heart, lung and kidney control','Describe the immune response']]},
 {k:'u3',sub:'Second year: molecules, microbes and anatomy',ch:[
  ['Molecular biology tools','PCR, CRISPR and DNA tests.',['PCR and sequencing','CRISPR']],
  ['Microbiology','The tiny life inside and around us.',['Bacteria and viruses','Antibiotics and resistance']],
  ['Human anatomy','Bones, muscles and organs in 3D.',['The skeleton','Major muscles','Organs in place']],
  ['Pharmacology basics','How drugs work in the body.',['Doses and receptors','Absorption and clearance']]],
  ms:['Milestone 5: ready for health-science programs',['Explain modern DNA tools','Describe microbes and resistance','Name major anatomy']]}]},
{id:'geol',n:'Geology 12',c:'#8a6a3d',hook:'Why does BC have earthquakes, gold and fossils of sea creatures on mountain tops?',st:[
 {k:'f',sub:'Earth Sciences 11 and earlier: start here if geology feels new',ch:[
  ['Earth\'s systems','Rock, water, air and life work together.',['The four spheres','Energy from the Sun and inside the Earth']],
  ['The rock cycle','Every rock was once another rock.',['Three rock families','How the cycle runs']],
  ['Maps and landforms','Reading the land like a pro.',['Contour lines','Scale and direction','BC landforms']],
  ['Plates: the first look','Continents on the move.',['Continental drift','Kinds of plate boundaries']],
  ['Deep time','Earth is very, very old.',['How old is old?','Fossils: the first look']],
  ['Chemistry for rocks','Elements and crystals.',['Common elements in the crust','Crystals']]],
  ms:['Milestone 1: ready for Geology 12',['Describe the rock cycle','Read a topographic map','Name the plate boundary types']]},
 {k:'g',sub:'BC Geology 12',ch:[
  ['Minerals','The building blocks of every rock.',['What a mineral is','Identifying minerals','Mineral groups']],
  ['Igneous rocks and volcanoes','BC sits on the Ring of Fire.',['Bowen\'s reaction series','Texture and cooling','Volcanoes and intrusions']],
  ['Sedimentary rocks','Reading old rivers, beaches and seas.',['Clastic and chemical sediments','Clues to the environment','Porosity and permeability']],
  ['Metamorphic rocks','Rocks changed by heat and pressure.',['Parent rock and conditions','Foliated and non-foliated','Contact and regional metamorphism']],
  ['BC resources','Mines, gas and pipelines in the news.',['How ore deposits form','Fossil fuels','Economics, environment and First Peoples']],
  ['Geologic time and fossils','4.6 billion years in one calendar.',['The geologic time scale','How fossils form','Fossils as evidence of evolution']],
  ['Dating the past','How we know a rock is 50 million years old.',['Relative dating rules','Radioactive dating','Correlating rock layers']],
  ['Plate tectonics and Earth\'s layers','Why continents move.',['Evidence for layers','Plate boundaries','Volcanic and mountain features']],
  ['Earthquakes','Getting ready for the Big One.',['Seismic waves','Locating an epicentre','Magnitude and hazards']],
  ['Folds, faults and maps','Reading a geologic map.',['Stress and plasticity','Faults and folds','Maps, cross-sections, strike and dip']],
  ['Weathering, erosion and landslides','How mountains wear down.',['Weathering','Erosion by water, wind and gravity','Mass wasting and its control']],
  ['Glaciers and groundwater','Ice ages and the water under our feet.',['Glacial landforms','Causes of ice ages','Aquifers and wells']],
  ['Course review','Walk into the final ready.',['Rocks and time review','Earth processes review','Mixed exam practice']]],
  ms:['Milestone 2: Geology 12 complete',['Identify rocks and how they formed','Date rock layers','Explain earthquakes, folds and faults']]},
 {k:'u1',sub:'Physical geology',ch:[
  ['Mineralogy','Crystals under the microscope.',['Crystal systems','Optical mineralogy']],
  ['Igneous and metamorphic petrology','Reading a rock\'s life story.',['Magma chemistry','Metamorphic facies']],
  ['Sedimentology and stratigraphy','Layers as a history book.',['Depositional environments','Sequence stratigraphy']]],
  ms:['Milestone 3: physical geology',['Identify minerals by their properties','Interpret igneous and metamorphic rocks','Read a stratigraphic column']]},
 {k:'u2',sub:'Earth structure',ch:[
  ['Structural geology','How rocks bend and break.',['Stress and strain','Fold and fault geometry']],
  ['Geophysics','Seeing inside the Earth.',['Seismology','Gravity and magnetism']],
  ['Plate tectonics in depth','The engine under BC.',['Subduction zones','Mountain building']]],
  ms:['Milestone 4: Earth structure',['Draw cross-sections','Read seismic data','Explain BC\'s tectonic setting']]},
 {k:'u3',sub:'Applied geology',ch:[
  ['Hydrogeology','Clean water from the ground.',['Groundwater flow','Contamination']],
  ['Natural hazards','Landslides, floods and the Big One.',['Hazard and risk','Engineering geology']],
  ['Economic geology','Finding and mining resources responsibly.',['Ore exploration','Mining and the environment']],
  ['Field mapping and GIS','A geologist\'s day outdoors.',['Field methods','GIS maps']]],
  ms:['Milestone 5: ready for upper-year geology',['Assess a hazard','Model groundwater flow','Make a geologic map']]}]},
{id:'sci',n:'Science 10 refresher',c:'#16a39a',hook:'The base that Grade 12 science stands on, in quick and friendly chapters.',st:[
 {k:'f',sub:'Science 8 and 9: the very first steps',ch:[
  ['Atoms and elements','Everything is made of atoms.',['Atoms','Elements and compounds','The periodic table']],
  ['Cells and reproduction','Every living thing starts as a cell.',['Cells','Mitosis and meiosis']],
  ['Ecosystems','How energy and matter cycle.',['Food webs','Carbon and water cycles']],
  ['Electricity','Charges, current and circuits.',['Static electricity','Simple circuits']]],
  ms:['Milestone 1: ready for Science 10',['Describe atoms and elements','Explain how cells divide','Build a simple circuit']]},
 {k:'g',nm:'Science 10',sub:'BC Science 10',ch:[
  ['DNA and genes','What makes you you.',['DNA, genes, chromosomes','Gene expression']],
  ['Inheritance','Why you have your grandma\'s eyes.',['Punnett squares','Dominance patterns','Sex-linked traits']],
  ['Mutation and selection','How species change.',['Mutations','Natural and artificial selection']],
  ['Applied genetics','GMOs, cloning and the questions they raise.',['Genetic technologies','Ethics']],
  ['Chemical reactions','Atoms rearrange; mass stays.',['Reaction types','Conservation of mass','Acids and bases']],
  ['Energy in reactions','Hand warmers and cold packs.',['Exothermic and endothermic','Activation energy']],
  ['Nuclear energy and radiation','Power plants, X-rays and dating fossils.',['Fission and fusion','Alpha, beta, gamma']],
  ['Energy','Roller coasters and hot chocolate.',['Potential and kinetic energy','Conservation of energy','Heat Q = mcΔT']],
  ['The universe','Where everything came from.',['The big bang','Evidence from telescopes']],
  ['Review','Ready for Grade 12 science.',['Mixed practice']]],
  ms:['Milestone 2: Science 10 complete',['Solve Punnett squares','Balance and classify reactions','Use energy equations']]},
 {k:'u1',nm:'Next step',sub:'Next: choose a Grade 12 science',ch:[
  ['Pick your path','Each subject leads to different university programs.',['Physics 12: engineering, physics','Chemistry 12: health, chemistry, engineering','Anatomy & Physiology 12: nursing, kinesiology, medicine','Geology 12: earth science, environment, mining']]],
  ms:['Milestone 3: your Grade 12 science chosen',['Know what each subject leads to','Start its Foundations stage']]}]}
];
/* chapter files that exist: ../book/<id>.html */
const OPEN=['physf5','phys7','chem4','anat7','geol9','sci8','physf1','physf7','physf2','physf3','physf4','physf6','physf8','phys1','phys2','phys3','phys5','phys6','phys8','phys9','phys10','phys11','phys12','phys4','phys13','physu1','physu2','physu3','physu4','physu5','physu6','physu7','physu8','physu9','physu10','physu11','physu12','physu13','physu16','physu17','chemf1','chemf2','chemf3','chemf4','chemf5','chemf6','physu14','physu15','chemf7','chemf8','chem3','chem5','chem6','chem7','chem8','chem9','chem10','chem11','chem12','chem1','chem2','chemu1','chemu2','chemu3','chemu4','chemu5','chemu6','chemu7','chemu8','chemu9','chemu10','chemu11','chemu12','chemu13','anatf1','anatf2','anatf3','anatf4','anatf5','anatf6','anat1','anat2','anat3','anat4','anat5','anat6','anat8','anat9','anat10','anat11','anat12','anat13','anatu1','anatu2','anatu3','anatu4','anatu5','anatu6','anatu7','anatu8','anatu9','anatu10','anatu11','anatu12','geolf1','geolf2','geolf3','geolf4','geolf5','geolf6','geol1','geol2','geol3','geol4','geol5','geol6','geol7','geol8','geol10','geol11','geol12','geol13','geolu1','geolu2','geolu3','geolu4','geolu5','geolu6','geolu7','geolu8','geolu9','geolu10','scif1','scif2','scif3','scif4','sci1','sci2','sci3','sci4','sci5','sci6','sci7','sci9','sci10','sciu1'];
/* a subject's stages with each chapter's file id and label (the id rule above) */
const chapters=s=>{let u=0;return s.st.map(t=>({...t,list:t.ch.map((c,i)=>{const p=t.k==='g'?'':t.k[0],n=p==='u'?++u:i+1;return {c,id:s.id+p+n,label:p.toUpperCase()+n}})}))};
