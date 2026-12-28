// Medicine names used to correct spelling. Generic names were checked against the open Indian-Medicine-Dataset (MIT licence).
// Small mistakes are corrected to the closest name. When two medicines are close, the app asks instead of guessing.
window.medicineNames=(()=>{
const LIST=`Abacavir|Abatacept|Abciximab|Abemaciclib|Acalabrutinib|Acamprosate|Acarbose|Acebrophylline|Aceclofenac|Acenocoumarol|Acetaminophen|Acetazolamide|
Acetylcysteine|Aciclovir|Aciloc|Acitretin|Acotiamide|Acrivastine|Acyclovir|Adalimumab|Adapalene|Adefovir|Ademetionine|Adenosine|Adrenaline|Aflibercept|
Agomelatine|Albendazole|Albumin|Alcaftadine|Aldactone|Alendronate|Alendronic acid|Alfacalcidol|Alfuzosin|Aliskiren|Alkof|Allegra|Allopurinol|
Allylestrenol|Almagate|Almotriptan|Alogliptin|Alpelisib|Alprazolam|Alprostadil|Alteplase|Althrocin|Altretamine|Aluminium hydroxide|Amantadine|Amaryl|
Ambrisentan|Ambroxol|Amifostine|Amikacin|Amiloride|Amineptine|Aminophylline|Amiodarone|Amisulpride|Amitriptyline|Amlexanox|Amlodipine|Amlokind|Amlong|
Amodiaquine|Amorolfine|Amoxapine|Amoxicillin|Amoxycillin|Ampicillin|Ampilox|Amrinone|Amylmetacresol|Anafranil|Anastrozole|Anidulafungin|Apixaban|
Apomorphine|Apraclonidine|Apremilast|Aprepitant|Aprotinin|Ardeparin|Arformoterol|Aripiprazole|Arkamin|Armodafinil|Arteether|Artemether|Arterolane|
Artesunate|Ascoril|Asenapine|Asparaginase|Aspirin|Astaxanthin|Astemizole|Asthalin|Atarax|Atazanavir|Atenolol|Atezolizumab|Ativan|Atocor|Atomoxetine|
Atorva|Atorvastatin|Atosiban|Atracurium|Atropine|Augmentin|Autrin|Avanafil|Avibactam|Avil|Axitinib|Azacitidine|Azathioprine|Azee|Azelastine|
Azelnidipine|Azilsartan|Azithral|Azithromycin|Aztreonam|Azulix|Bacampicillin|Bacitracin|Baclofen|Bactrim|Balofloxacin|Balsalazide|Bambuterol|
Baricitinib|Basiliximab|Becaplermin|Beclometasone|Becosules|Bemiparin|Bempedoic acid|Benadon|Benadryl|Benazepril|Bendamustine|Benfotiamine|Benidipine|
Benserazide|Benzocaine|Benzonatate|Benzoyl peroxide|Benzthiazide|Benzydamine|Bepotastine|Besifloxacin|Betadine|Betahistine|Betamethasone|Betaxolol|
Bethanechol|Betnovate|Bevacizumab|Bezafibrate|Bicalutamide|Bifonazole|Bilastine|Bimatoprost|Biotin|Bisacodyl|Bisoprolol|Bivalirudin|Bleomycin|
Blonanserin|Boric acid|Bortezomib|Bosentan|Bosutinib|Brimonidine|Brinzolamide|Brivaracetam|Bromelain|Bromfenac|Bromhexine|Bromocriptine|Brufen|
Buclizine|Budecort|Budesonide|Bupivacaine|Buprenorphine|Bupropion|Buscopan|Buserelin|Buspirone|Busulfan|Butenafine|Butorphanol|Cabazitaxel|Cabergoline|
Cabozantinib|Caffeine|Calamine|Calcipotriol|Calcitonin|Calcitriol|Calcium|Calcium carbonate|Calpol|Camostat|Camylofin|Canagliflozin|Candesartan|Candid|
Capecitabine|Capmatinib|Capreomycin|Captopril|Carbamazepine|Carbazochrome|Carbenicillin|Carbetocin|Carbidopa|Carbimazole|Carbocisteine|Carboplatin|
Carboprost|Carboxymethylcellulose|Cardace|Cardivas|Carfilzomib|Cariprazine|Carisoprodol|Carmustine|Caroverine|Carvedilol|Casirivimab|Caspofungin|
Cefaclor|Cefadroxil|Cefalexin|Cefazolin|Cefdinir|Cefditoren|Cefepime|Cefetamet|Cefixime|Cefoperazone|Cefotaxime|Cefpirome|Cefpodoxime|Cefprozil|
Ceftazidime|Ceftibuten|Ceftizoxime|Ceftriaxone|Cefuroxime|Celecoxib|Celiprolol|Centchroman|Cephalexin|Ceritinib|Certoparin|Cetilistat|Cetirizine|
Cetrimide|Cetrorelix|Cetuximab|Cetzine|Chlorambucil|Chloramphenicol|Chlordiazepoxide|Chlorhexidine|Chlormezanone|Chloroprocaine|Chloroquine|
Chlorphenamine|Chlorpheniramine|Chlorpromazine|Chlorpropamide|Chlorthalidone|Chlorzoxazone|Cholecalciferol|Cholestyramine|Chondroitin|Chromium|
Chymoral|Ciclesonide|Ciclopirox|Ciclosporin|Cifran|Cilacar|Cilastatin|Cilnidipine|Cilostazol|Cimetidine|Cinacalcet|Cinitapride|Cinnarizine|Cinod|
Ciplactin|Ciplox|Ciprofloxacin|Cisapride|Cisatracurium|Cisplatin|Citalopram|Citicoline|Cladribine|Clarithromycin|Clavam|Clavulanic acid|Clebopride|
Clemastine|Clexane|Clidinium|Clindamycin|Clioquinol|Clobazam|Clobetasol|Clobetasone|Clofarabine|Clofazimine|Clomiphene|Clomipramine|Clonazepam|
Clonidine|Clopidogrel|Clopilet|Clotrimazole|Cloxacillin|Clozapine|Cobadex|Codeine|Coenzyme Q10|Colchicine|Colecalciferol|Colesevelam|Combiflam|Concor|
Conivaptan|Corex|Cremaffin|Crestor|Crizotinib|Crocin|Crotamiton|Cyanocobalamin|Cyclandelate|Cyclobenzaprine|Cyclopam|Cyclopentolate|Cyclophosphamide|
Cycloserine|Cyclosporine|Cyproheptadine|Cyproterone|Cytarabine|Dabigatran|Dacarbazine|Daclatasvir|Daclizumab|Dacomitinib|Dactinomycin|Dalfampridine|
Dalteparin|Danazol|Daonil|Dapagliflozin|Dapoxetine|Dapsone|Daptomycin|Daratumumab|Darifenacin|Darunavir|Dasatinib|Daunorubicin|Decitabine|Deferasirox|
Deferiprone|Deferoxamine|Deflazacort|Degarelix|Dehydroepiandrosterone|Demeclocycline|Denosumab|Deplatt|Deriphyllin|Desidustat|Desloratadine|
Desmopressin|Desogestrel|Desonide|Desoximetasone|Desvenlafaxine|Dexamethasone|Dexchlorpheniramine|Dexibuprofen|Dexketoprofen|Dexlansoprazole|
Dexmedetomidine|Dexona|Dexpanthenol|Dexrabeprazole|Dextromethorphan|Dextropropoxyphene|Dextrose|Diacerein|Diamicron|Diastase|Diazepam|Diazoxide|
Dibucaine|Diclofenac|Dicloxacillin|Dicyclomine|Didanosine|Dienogest|Diethylcarbamazine|Difluprednate|Digene|Digoxin|Dihydralazine|Diloxanide|Diltiazem|
Dilzem|Dimenhydrinate|Dimercaprol|Dimethicone|Dimethindene|Dinoprostone|Diosmin|Diphenhydramine|Diphenoxylate|Dipyridamole|Disopyramide|Disprin|
Disulfiram|Dithranol|Divalproex|Dobutamine|Docetaxel|Docusate|Dolo|Dolonex|Dolutegravir|Domperidone|Domstal|Donepezil|Dopamine|Doripenem|Dorzolamide|
Dosulepin|Doxapram|Doxazosin|Doxepin|Doxifluridine|Doxofylline|Doxorubicin|Doxycycline|Doxylamine|Dronedarone|Drospirenone|Drotaverine|Drotin|
Dulaglutide|Dulcolax|Duloxetine|Duolin|Durvalumab|Dutasteride|Dydrogesterone|Dytor|Ebastine|Eberconazole|Econazole|Ecosprin|Edaravone|Efavirenz|
Eflornithine|Efonidipine|Electral|Eletriptan|Eliquis|Eltrombopag|Eltroxin|Embramine|Emeset|Empagliflozin|Emtricitabine|Enalapril|Enalaprilat|
Enclomiphene|Endoxifen|Eno|Enoxaparin|Enrofloxacin|Entacapone|Entecavir|Enterogermina|Enzalutamide|Epalrestat|Eperisone|Ephedrine|Epinastine|
Epirubicin|Eplerenone|Eprosartan|Eptifibatide|Eptoin|Erdosteine|Erenumab|Ergocalciferol|Ergotamine|Erlotinib|Ertapenem|Erythromycin|Escitalopram|
Eslicarbazepine|Esmolol|Esomeprazole|Estradiol|Estramustine|Estriol|Eszopiclone|Etanercept|Ethacridine|Ethambutol|Ethamsylate|Ethionamide|
Ethylmorphine|Etidronate|Etizolam|Etodolac|Etofylline|Etomidate|Etonogestrel|Etoposide|Etoricoxib|Everolimus|Evion|Evogliptin|Exemestane|Exenatide|
Ezetimibe|Famciclovir|Famotidine|Faropenem|Favipiravir|Febuxostat|Felbinac|Felodipine|Fenbendazole|Fenfluramine|Fenofibrate|Fenoverine|Fenpiverinium|
Fentanyl|Fenticonazole|Feracrylum|Ferric carboxymaltose|Ferrous ascorbate|Ferrous sulphate|Fexofenadine|Fexy|Filgrastim|Fimasartan|Finasteride|
Finerenone|Fingolimod|Flagyl|Flavoxate|Flecainide|Fluconazole|Flucytosine|Fludarabine|Fludrocortisone|Flumazenil|Flunarizine|Fluorescein|
Fluorometholone|Fluorouracil|Fluoxetine|Flupenthixol|Flupentixol|Fluphenazine|Flupirtine|Flurazepam|Flurbiprofen|Flutamide|Fluticasone|Fluvastatin|
Fluvoxamine|Folic acid|Folvite|Fondaparinux|Foracort|Formoterol|Forxiga|Fosaprepitant|Fosfomycin|Fosinopril|Fosphenytoin|Framycetin|Frusemide|
Fulvestrant|Furazolidone|Furosemide|Fusidic acid|Gabapentin|Gabapin|Galantamine|Galvus|Ganciclovir|Ganirelix|Gardenal|Garenoxacin|Gatifloxacin|
Gefitinib|Gelusil|Gemcitabine|Gemfibrozil|Gemifloxacin|Gemigliptin|Gentamicin|Gestodene|Glibenclamide|Gliclazide|Glimepiride|Glipizide|Glucagon|
Glucobay|Gluconorm|Glucosamine|Glutathione|Glycerin|Glyceryl trinitrate|Glyciphage|Glycomet|Glycopyrrolate|Glycopyrronium|Glynase|Glyxambi|Golimumab|
Gramicidin|Granisetron|Grilinctus|Griseofulvin|Guaifenesin|Halobetasol|Halometasone|Haloperidol|Halothane|Heparin|Hesperidin|Hifenac|Homatropine|
Humalog|Human insulin|Huminsulin|Hyaluronidase|Hydralazine|Hydrochlorothiazide|Hydrocortisone|Hydroquinone|Hydrotalcite|Hydroxocobalamin|
Hydroxychloroquine|Hydroxyprogesterone|Hydroxyurea|Hydroxyzine|Hyoscine|Hyoscyamine|Ibandronate|Ibandronic acid|Ibrutinib|Ibuprofen|Ibutilide|
Idarubicin|Idebenone|Idoxuridine|Ifosfamide|Iguratimod|Ilaprazole|Iloperidone|Imatinib|Imdevimab|Imidapril|Imipenem|Imipramine|Imiquimod|Indacaterol|
Indapamide|Inderal|Indinavir|Indometacin|Indomethacin|Infliximab|Insulin|Insulin aspart|Insulin degludec|Insulin glargine|Insulin lispro|Iohexol|
Iopamidol|Iopromide|Ipratropium|Irbesartan|Irinotecan|Iron|Iron sucrose|Isabgol|Isavuconazole|Isoflurane|Isoniazid|Isoprenaline|Isosorbide dinitrate|
Isosorbide mononitrate|Isotretinoin|Isoxsuprine|Ispaghula|Istamet|Itolizumab|Itopride|Itraconazole|Ivabradine|Ivermectin|Ixabepilone|Jalra|Janumet|
Januvia|Jardiance|Kanamycin|Ketamine|Ketoconazole|Ketoprofen|Ketorolac|Ketotifen|Kojic acid|Labetalol|Lacidipine|Lacosamide|Lactitol|Lactobacillus|
Lactose|Lactulose|Lafutidine|Lamivudine|Lamotrigine|Lansoprazole|Lantus|Lapatinib|Laropiprant|Lasilactone|Lasix|Latanoprost|Ledipasvir|Leflunomide|
Lemborexant|Lenalidomide|Lenograstim|Lenvatinib|Lercanidipine|Letrozole|Leuprorelin|Levamisole|Levera|Levetiracetam|Levipil|Levobunolol|Levocetirizine|
Levocloperastine|Levodopa|Levodropropizine|Levofloxacin|Levolin|Levomilnacipran|Levonadifloxacin|Levonorgestrel|Levosalbutamol|Levosimendan|
Levosulpiride|Levothyroxine|Librium|Lidocaine|Limcee|Linagliptin|Lincomycin|Lindane|Linezolid|Lipitor|Liraglutide|Lisinopril|Lithium carbonate|Liv 52|
Livogen|Lixisenatide|Lomefloxacin|Lomotil|Lomustine|Lonazep|Loperamide|Lopinavir|Loratadine|Lorazepam|Lorcaserin|Lorlatinib|Lornoxicam|Losar|Losartan|
Lovastatin|Loxapine|Lubiprostone|Luliconazole|Lumefantrine|Lurasidone|Lycopene|Lymecycline|Lynestrenol|Macitentan|Magaldrate|Magnesium|
Magnesium hydroxide|Mahacef|Mannitol|Maraviroc|Mebendazole|Mebeverine|Meclizine|Medrol|Medroxyprogesterone|Mefenamic acid|Mefloquine|Meftal|Megestrol|
Melatonin|Melitracen|Meloxicam|Melphalan|Memantine|Menadione|Menthol|Mepacrine|Mephenesin|Mephentermine|Mepolizumab|Mercaptopurine|Meropenem|
Mesalazine|Mesterolone|Metadoxine|Metamizole|Metaxalone|Metformin|Methimazole|Methionine|Methocarbamol|Methotrexate|Methoxsalen|Methylcellulose|
Methylcobalamin|Methyldopa|Methylergometrine|Methylphenidate|Methylprednisolone|Metoclopramide|Metolar|Metolazone|Metoprolol|Metrogyl|Metronidazole|
Mexiletine|Mianserin|Micafungin|Miconazole|Midazolam|Midodrine|Mifepristone|Miglitol|Milnacipran|Milrinone|Miltefosine|Minocycline|Minoxidil|
Mirabegron|Mirtazapine|Misoprostol|Mitomycin|Mitoxantrone|Mixtard|Mizolastine|Mobizox|Moclobemide|Modafinil|Molnupiravir|Mometasone|Monobenzone|
Monocef|Montair|Montek|Montelukast|Moov|Morphine|Mosapride|Mox|Moxifloxacin|Moxikind|Moxonidine|Mucinac|Multivitamin|Mupirocin|Mycophenolate|
Nabumetone|Nadifloxacin|Nadroparin|Naftopidil|Nalbuphine|Naloxone|Naltrexone|Naphazoline|Naprosyn|Naproxen|Naratriptan|Natalizumab|Natamycin|
Nateglinide|Nattokinase|Naxdom|Nebivolol|Nefopam|Nelfinavir|Neomycin|Neosporin|Neostigmine|Nepafenac|Netarsudil|Netilmicin|Netupitant|Neurobion|
Nevirapine|Nexito|Nexpro|Niacinamide|Nicardia|Nicergoline|Niclosamide|Nicorandil|Nicotinamide|Nicotine|Nifedipine|Nilotinib|Nimesulide|Nimodipine|
Nimorazole|Nimotuzumab|Nintedanib|Nirmatrelvir|Nise|Nitazoxanide|Nitrazepam|Nitrendipine|Nitrofurantoin|Nitrofurazone|Nitroglycerin|Nitroprusside|
Nivolumab|Nizatidine|Norepinephrine|Norethisterone|Norflox|Norfloxacin|Norgestrel|Nortriptyline|Noscapine|Novamox|Novomix|Novorapid|Nystatin|
Octenidine|Ofatumumab|Oflox|Ofloxacin|Okacet|Olanzapine|Olaparib|Olmesartan|Olmezest|Olopatadine|Omalizumab|Omega-3|Omeprazole|Omez|Ondansetron|Ondem|
Opipramol|Oral rehydration salts|Orciprenaline|Orlistat|Ornidazole|Orofer|Oseltamivir|Osimertinib|Oxaceprol|Oxaliplatin|Oxaprozin|Oxazepam|
Oxcarbazepine|Oxetacaine|Oxiconazole|Oxra|Oxybutynin|Oxyfedrin|Oxymetazoline|Oxyphenbutazone|Oxyphenonium|Oxytetracycline|Oxytocin|Ozagrel|Ozenoxacin|
Pacimol|Paclitaxel|Palbociclib|Paliperidone|Palonosetron|Pamabrom|Pamidronate|Pan|Pan D|Pancreatin|Pancuronium|Panitumumab|Pantocid|Pantodac|Pantop|
Pantoprazole|Papain|Papaverine|Paracetamol|Parecoxib|Parnaparin|Paroxetine|Paxidep|Pazopanib|Pazufloxazin|Pefloxacin|Pegaspargase|Pegfilgrastim|
Pembrolizumab|Pemetrexed|Penfluridol|Penicillamine|Penicillin|Penicillin G|Penicillin V|Pentazocine|Pentoxifylline|Pepsin|Perampanel|Perindopril|
Permethrin|Pertuzumab|Pethidine|Phenazone|Phenazopyridine|Phenformin|Phenindione|Pheniramine|Phenobarbital|Phenobarbitone|Phenoxybenzamine|
Phenylephrine|Phenyramidol|Phenytoin|Pholcodine|Phytomenadione|Pidotimod|Pilocarpine|Pimecrolimus|Pimozide|Pindolol|Pioglitazone|Piperacillin|
Piperaquine|Piperazine|Piracetam|Pirfenidone|Piribedil|Piroxicam|Pitavastatin|Pitofenone|Pizotifen|Plerixafor|Polidocanol|Polycarbophil|Pomalidomide|
Posaconazole|Potassium chloride|Potassium citrate|Potassium nitrate|Povidone iodine|Pralidoxime|Pramipexole|Pramoxine|Prasugrel|Pravastatin|
Praziquantel|Prazosin|Prednicarbate|Prednisolone|Prednisone|Pregabalin|Pregabid|Prilocaine|Primaquine|Primidone|Primolut|Probenecid|Procarbazine|
Prochlorperazine|Procyclidine|Progesterone|Proguanil|Prolomet|Promethazine|Propafenone|Proparacaine|Propofol|Propranolol|Prothionamide|Prucalopride|
Prulifloxacin|Pseudoephedrine|Psoralen|Pyrazinamide|Pyridostigmine|Pyrimethamine|Pyritinol|Quetiapine|Quinapril|Quinidine|Quinine|Quiniodochlor|
Rabeprazole|Racecadotril|Raloxifene|Raltegravir|Ramelteon|Ramipril|Ramosetron|Ramucirumab|Ranibizumab|Ranitidine|Ranolazine|Rantac|Rasagiline|
Rasburicase|Razo|Rebamipide|Reboxetine|Regorafenib|Remdesivir|Repaglinide|Reserpine|Restyl|Resveratrol|Retapamulin|Reteplase|Revaprazan|Reviparin|
Revital|Ribavirin|Ribociclib|Rifabutin|Rifampicin|Rifaximin|Riluzole|Rimonabant|Riociguat|Ripasudil|Risedronate|Risperidone|Ritodrine|Ritonavir|
Rituximab|Rivaroxaban|Rivastigmine|Rizatriptan|Rocuronium|Rofecoxib|Roflumilast|Romiplostim|Ropinirole|Ropivacaine|Rosiglitazone|Rosuvas|Rosuvastatin|
Roxatidine|Roxithromycin|Rozavel|Rozucor|Rucaparib|Rupatadine|Rutoside|Ruxolitinib|Rybelsus|S-Amlodipine|Sacubitril|Safinamide|Salbutamol|
Salicylic acid|Salmeterol|Saquinavir|Sargramostim|Saridon|Saroglitazar|Satranidazole|Saxagliptin|Secnidazole|Secukinumab|Selegiline|Selenium|Selexipag|
Semaglutide|Seratrodast|Seroflo|Serratiopeptidase|Sertaconazole|Sertindole|Sertraline|Sevelamer|Sevoflurane|Shelcal|Sibelium|Sildenafil|Silodosin|
Silymarin|Simethicone|Simvastatin|Sinarest|Sirolimus|Sisomicin|Sitagliptin|Sodium bicarbonate|Sodium chloride|Sodium fluoride|Sodium valproate|
Sofalcone|Sofosbuvir|Soframycin|Solifenacin|Somatostatin|Somatropin|Sorafenib|Sorbitol|Sorbitrate|Sotalol|Sparfloxacin|Spiramycin|Spironolactone|
Sporidex|Stamlo|Stanozolol|Stavudine|Stemetil|Storvas|Streptokinase|Streptomycin|Stugeron|Sucralfate|Sugammadex|Sulbactam|Sulfadiazine|
Sulfamethopyrazine|Sulfamethoxazole|Sulfasalazine|Sulfiram|Sulphacetamide|Sulphadoxine|Sulpiride|Sumatriptan|Sunitinib|Supradyn|Susten|Suxamethonium|
Synflex|Tacalcitol|Tacrolimus|Tadalafil|Tafamidis|Tafluprost|Tamoxifen|Tamsulosin|Tapentadol|Taxim|Tazarotene|Tazobactam|Teczine|Tegafur|Tegaserod|
Tegretol|Teicoplanin|Telbivudine|Telma|Telmikind|Telmisartan|Telsar|Temozolomide|Temsirolimus|Tenecteplase|Teneligliptin|Tenoxicam|Terazosin|
Terbinafine|Terbutaline|Terfenadine|Teriflunomide|Teriparatide|Terizidone|Terlipressin|Testosterone|Tetrabenazine|Tetracaine|Tetracosactide|
Tetracycline|Tetrahydrozoline|Thalidomide|Theophylline|Thiamine|Thiocolchicoside|Thioguanine|Thioridazine|Thiotepa|Thyronorm|Thyroxine|Tiagabine|
Tianeptine|Tiapride|Tibolone|Ticagrelor|Ticarcillin|Ticlopidine|Tigecycline|Timolol|Tinidazole|Tinzaparin|Tioconazole|Tiotropium|Tipiracil|Tirofiban|
Tiropramide|Tirzepatide|Tizanidine|Tobramycin|Tocilizumab|Tocopherol|Tofacitinib|Tofisopam|Tolbutamide|Tolfenamic acid|Tolmetin|Tolnaftate|Tolperisone|
Tolterodine|Tolvaptan|Tonact|Topamax|Topiramate|Topiroxostat|Topotecan|Torasemide|Trabectedin|Trajenta|Tramadol|Tramazac|Trametinib|Tranexamic acid|
Tranylcypromine|Trastuzumab|Travoprost|Trazodone|Treosulfan|Tretinoin|Triamcinolone|Triamterene|Triclofos|Trifluoperazine|Trifluridine|Trihexyphenidyl|
Trimebutine|Trimetazidine|Trimethoprim|Trimipramine|Trioxasalen|Triprolidine|Triptorelin|Tropicamide|Trospium|Troxerutin|Troxipide|Trypsin|Tryptomer|
Tulobuterol|Udenafil|Udiliv|Ulinastatin|Ultracet|Umeclidinium|Uprise|Urimax|Urofollitropin|Urokinase|Ursodeoxycholic acid|Valaciclovir|Valacyclovir|
Valdecoxib|Valethamate|Valganciclovir|Valium|Valproic acid|Valsartan|Vancomycin|Vandetanib|Vardenafil|Varenicline|Vasopressin|Vecuronium|Velpatasvir|
Venlafaxine|Ventorlin|Verapamil|Vericiguat|Verteporfin|Vertin|Vigabatrin|Vilanterol|Vilazodone|Vildagliptin|Vinblastine|Vincristine|Vinorelbine|
Vinpocetine|Vitamin A|Vitamin B complex|Vitamin B1|Vitamin B12|Vitamin B2|Vitamin B3|Vitamin B6|Vitamin B9|Vitamin C|Vitamin D|Vitamin D3|Vitamin E|
Vitamin K|Voglibose|Volini|Vomikind|Voriconazole|Vortioxetine|Voveran|Warfarin|Wikoryl|Wysolone|Xarelto|Xipamide|Xylitol|Xylometazoline|Zafirlukast|
Zaleplon|Zaltoprofen|Zerodol|Zidovudine|Zifi|Zileuton|Zinc|Zincovit|Ziprasidone|Zocon|Zoledronic acid|Zolmitriptan|Zolpidem|Zonisamide|Zopiclone|Zoryl|
Zotepine|Zuclopenthixol|Zyrtec`.replace(/\n/g,'').split('|');
// Different spellings of the same medicine. Both are accepted, and neither is changed.
const SAME={acyclovir:'aciclovir',amoxycillin:'amoxicillin',chlorpheniramine:'chlorphenamine',thyroxine:'levothyroxine',indomethacin:'indometacin',phenobarbitone:'phenobarbital',flupenthixol:'flupentixol',frusemide:'furosemide',cephalexin:'cefalexin',cyclosporine:'ciclosporin',valaciclovir:'valacyclovir','vitamin d':'vitamin d3',cholecalciferol:'colecalciferol'};
const bare=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/^vit /,'vitamin '),names=new Map(LIST.map(m=>[bare(m),m])),joined=new Map(LIST.map(m=>[bare(m).replace(/ /g,''),m]));
const FORM=/\b(tab|tabs|tablets?|caps?|capsules?|syrup|syp|inj|injection|drops|cream|gel|ointment|sr|xr|er|mr|od|bd|hs)\b\.?/gi,DOSE=/(?<![a-z\d.,])\d+(?:[.,]\d+)*\s?(?:mg|mcg|ml|iu|gm|g|%)?(?![a-z0-9])/gi;
// Number of single-letter slips between two words, counting swapped neighbours as one
const slips=(a,b)=>{const d=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=0;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[a.length][b.length]};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1),end=s=>s.split(' ').at(-1);
const one=raw=>{raw=raw.trim();const whole=bare(raw),tight=joined.get(whole.replace(/ /g,''));if(tight)return{ok:tight};
 const dose=(raw.match(DOSE)||[]).map(x=>x.trim()).join(' '),word=bare(raw.replace(DOSE,' ').replace(FORM,' ')),n=word.length,add=m=>dose?m+' '+dose:m;
 if(names.has(word))return{ok:cap(raw)};if(n<4)return{};
 const wide=n<5?1:n<8?2:3,safe=n<5?0:n<8?1:n<12?2:3,seen=new Set(),found=[];
 for(const[k,m]of names){if(k.length<4||Math.abs(k.length-n)>wide)continue;const s=slips(word,k);if(s<=wide)found.push([s,k[0]===word[0]?0:1,m,k])}
 const near=found.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).filter(x=>{const id=SAME[x[3]]||x[3];return!seen.has(id)&&seen.add(id)});if(!near.length)return{};
 const[a,b]=near,clear=a[0]<=safe&&(n>7||!a[1])&&(!b||b[0]-a[0]>1||(a[0]===1&&b[0]>1))&&!(word.startsWith('vit')&&end(word)!==end(a[3]));
 return clear?{fix:add(a[2])}:{ask:near.slice(0,3).map(x=>add(x[2]))}};
// Gives {ok} for a known name, {fix} for a corrected one, {ask} for close calls, or {} when nothing matches
const find=text=>{const parts=text.split(/\s*(?:\+|\/|&|,(?!\d)|\band\b|\bwith\b)\s*/i).filter(Boolean);if(parts.length<2)return one(text);const r=parts.map(one);
 return r.every(x=>x.ok)?{ok:cap(text.trim())}:r.every(x=>x.ok||x.fix)?{fix:r.map(x=>x.ok||x.fix).join(' + ')}:{}};
return{LIST,SAME,find,bare}})();
