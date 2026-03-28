# 🥄 Interactive Bending Spoon Animation

Ένα διαδραστικό web component που παρουσιάζει ένα κουτάλι που λυγίζει ανάλογα με την κίνηση του κέρσορα!

## ✨ Χαρακτηριστικά

- **Διαδραστικό Animation**: Το κουτάλι λυγίζει αριστερά ή δεξιά ανάλογα με τη θέση του κέρσορα
- **Responsive Design**: Λειτουργεί σε όλες τις συσκευές (desktop, tablet, mobile)
- **Smooth Animations**: Χρήση CSS transforms για απαλές μεταβάσεις
- **Touch Support**: Υποστήριξη για αφή σε mobile συσκευές
- **Keyboard Controls**: Χρήση βελακιών και spacebar για εφέ
- **Visual Effects**: Dramatic bending εφέ με click

## 🎮 Πώς να το Χρησιμοποιήσετε

### Βασικές Λειτουργίες:
- **Κίνηση Mouse**: Κινήστε το ποντίκι αριστερά/δεξιά για να λυγίσει το κουτάλι
- **Click**: Κάντε click στο κουτάλι για dramatic bending εφέ
- **Keyboard**:
  - `←` (Αριστερό βελάκι): Λύγισμα αριστερά
  - `→` (Δεξιό βελάκι): Λύγισμα δεξιά
  - `Space`: Τυχαίο dramatic λύγισμα

### Mobile/Touch:
- Αγγίξτε και σύρετε για να κάνετε το κουτάλι να λυγίσει

## 🚀 Εγκατάσταση και Εκτέλεση

### Απλή Εκτέλεση:
1. Κλωνοποιήστε ή κατεβάστε το repository
2. Ανοίξτε το `index.html` στον browser σας
3. Απολαύστε το animation!

### Live Server (Προτεινόμενο):
1. Εγκαταστήστε το Live Server extension στο VS Code
2. Right-click στο `index.html` → "Open with Live Server"
3. Η σελίδα θα ανοίξει αυτόματα στο http://localhost:5500

## 📁 Δομή Project

```
benting_spoon/
├── index.html          # Main HTML file
├── style.css           # CSS styling και animations
├── script.js           # JavaScript για interactions
├── README.md           # Αυτό το αρχείο
└── .github/
    └── copilot-instructions.md
```

## 🎨 Τεχνικές Λεπτομέρειες

### HTML Structure:
- Semantic HTML με accessibility σε μυαλό
- Responsive viewport setup
- Clean container structure

### CSS Features:
- CSS Grid και Flexbox για layout
- CSS transforms για smooth animations
- Linear gradients για realistic metallic look
- Drop shadows και inset shadows για depth
- Responsive breakpoints για mobile
- Keyframe animations για dramatic effects

### JavaScript Implementation:
- ES6 Class-based architecture
- Event delegation για performance
- Touch events για mobile support
- Smooth easing functions
- Keyboard accessibility
- Load animations για visual appeal

## 🔧 Προσαρμογές

### Αλλαγή Ευαισθησίας:
Στο `script.js`, γραμμή ~45:
```javascript
const maxRotation = 20; // Αλλάξτε αυτή την τιμή
```

### Αλλαγή Χρωμάτων:
Στο `style.css`, προσαρμόστε τα gradients:
```css
background: linear-gradient(45deg, #c0c0c0, #e8e8e8);
```

### Αλλαγή Animation Speed:
Στο `style.css`:
```css
transition: transform 0.1s ease-out; /* Αλλάξτε το 0.1s */
```

## 🌟 Μελλοντικές Βελτιώσεις

- [ ] Προσθήκη περισσότερων σχημάτων κουταλιού
- [ ] Sound effects
- [ ] Particle effects
- [ ] 3D transformations
- [ ] Physics-based bending
- [ ] Customizable spoon materials
- [ ] Animation presets

## 🐛 Troubleshooting

### Το animation δεν λειτουργεί:
- Βεβαιωθείτε ότι το JavaScript είναι ενεργοποιημένο
- Ελέγξτε το console για errors
- Δοκιμάστε σε διαφορετικό browser

### Performance issues:
- Κλείστε άλλα tabs του browser
- Μειώστε το maxRotation στο script.js

## 📱 Browser Support

- ✅ Chrome (προτεινόμενο)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ❓ IE (μη υποστηριζόμενο)

## 📄 License

MIT License - Χρησιμοποιήστε το ελεύθερα!

---

Φτιαγμένο με ❤️ για διαδραστικά web animations!
\n+## ⚙ Προηγμένο Pro Panel & Profiles
Το νέο panel (πάνω δεξιά) παρέχει πλήρη έλεγχο γεωμετρίας, δυναμικής και υλικού. Όλες οι τιμές ενημερώνουν άμεσα την καμπύλη μέσω επαναυπολογισμού του ενιαίου SVG path.

### Ενότητες
- Bend Dynamics: καμπύλωση & φυσική απόσβεση.
- Geometry: ακτίνες bowl, μήκος λαβής, πλάτη, δείγματα.
- Bowl Shaping: εξαγωνικό βάρος πλευρικής μετατόπισης & blending λαιμού.
- Profiles: custom πίνακες (0..1) για lateral & downward falloff.
- Toggles: invertDirection, freezeAnimation, showPoints.
- Presets: Save / Load / Delete / Export / Import JSON.
- Material & Quality: metallicEnabled, shineIntensity, reflectionStrength, brushedAmount, bevelStrength, quality (low/medium/high), autoIdle.

### Προφίλ
Γράψε λίστα αριθμών χωρισμένων με κόμμα/κενά. Η καμπύλη εξομαλύνεται γραμμικά ανάμεσα στα δείγματα. Κενό σημαίνει procedural power law.

### Presets JSON Δομή (ενδεικτικό)
```json
{
  "curvePower":1.35,
  "maxLateral":55,
  "bowlShiftFactor":0.55,
  "bowlDownMax":38,
  "downwardExp":1.1,
  "damping":0.16,
  "metallicEnabled":true,
  "shineIntensity":0.85,
  "reflectionStrength":0.7,
  "brushedAmount":0.4,
  "bevelStrength":0.5,
  "quality":"high"
}
```

## 🪞 Metallic & Optical Stack
Το υλικό ασημιού συντίθεται από πολλαπλές στρώσεις & φίλτρα:

| Layer | ID / Περιγραφή |
|-------|----------------|
| Base Gradient | `#metal-base` linear multi-stop ψυχρό→θερμό γκρι |
| Hotspot Masked Fill | `#metal-hotspot` radial gradient (κινητό hotspot) |
| Dual Spec Filter | `#dual-spec` δύο lobes (broad soft + tight sharp) |
| Brushed Noise | Turbulence + ColorMatrix για ανισοτροπική υφή |
| Reflection Strips | `#reflection-strips` κατακόρυφες ελεγχόμενες ραβδώσεις |
| Rim Highlight | `#spoon-rim-highlight` adaptive opacity + after-glow |
| Bevel Edge | `#spoon-bevel` λεπτό specular χείλος με stroke-opacity drive |
| Inner Shadow | `#spoon-inner-shadow` multiply falloff για βάθος |

### Dynamic Lighting Logic
- Επανατοποθέτηση dual point lights βάσει οριζόντιας θέσης κέρσορα & bend amplitude.
- Gradient περιστροφή (matrix transform) για pseudo-φωτοσκίαση.
- Reflection strips offset με μετακίνηση κέρσορα και scaling με |bend|.
- Idle shimmer: χαμηλής συχνότητας μετατόπιση hotspot όταν idle >2.5s.
- Adaptive throttle: ρυθμίζει interval ενημέρωσης (18–55ms) ανά FPS & idle state.

### Μεταβλητές Υλικού
| Όνομα | Επίδραση |
|-------|----------|
| `shineIntensity` | Ενισχύει hotspot + rim base opacity |
| `reflectionStrength` | Διαφάνεια / ένταση reflection strips |
| `brushedAmount` | (Reserved hook) τροποποίηση noise blend (τρέχουσα έκδοση σταθερό scaling) |
| `bevelStrength` | Ενίσχυση bevel stroke + inner shadow |
| `quality` | Δείγματα γεωμετρίας + (μελλοντικά) feature gating |
| `autoIdle` | Ενεργοποιεί idle shimmer / μειώνει updates |

### After-Glow & Ripples
- Με το dramatic bend εφαρμόζεται προσωρινή after-glow αύξηση στο rim (decaying oscillation).
- Click ripple: Προσθέτει expanding radial φωτεινή μάσκα εντός `#hotspot-mask` (διαφανείς κύκλοι που fade out).

## 🧪 Quality Levels (Στόχος Επέκτασης)
- high: πλήρης γεωμετρία (>=70 samples / >=40 ellipse samples), όλα τα οπτικά.
- medium: μειωμένα samples, διατηρεί dual spec & reflections.
- low: ακόμα λιγότερα samples, μπορεί να αφαιρέσει reflection strips / tight lobe (μελλοντικό gating).

## 🛠 Debug Points
Ενεργοποίησε `showPoints` για να δεις:
- Μπλε: bowl perimeter samples.
- Πορτοκαλί: handle spine samples.

## 📤 Export SVG
Το exported αρχείο περιλαμβάνει το τελικό path και gradients/filters ώστε να ανοίγει σε vector editors (Inkscape, Figma, Illustrator). Προσωρινές animation κλάσεις αφαιρούνται.

## 📈 Performance Σημειώσεις
- Batch updates (εκκρεμές): συγκέντρωση attribute writes σε ένα RAF cycle.
- Adaptive lighting μειώνει CPU σε χαμηλά FPS ή idle.
- Προφίλ & δείγματα: μείωσε `samples` / `ellipseSamples` αν δεις stutter.

## ✅ Επόμενα Βήματα (Roadmap)
- Πλήρες feature gating ανά quality tier.
- Batch DOM attribute staging.
- UI sliders για brushedAmount live reblending.
- Optional color tint presets (chrome, titanium, warm steel).

\n+## 🛠 Προχωρημένες Λεπτομέρειες (SVG Single Piece)

Η αρχική έκδοση με div segments αντικαταστάθηκε από ένα ενιαίο SVG spoon:

- `#handle-path`: Το κύριο σώμα (λαβή) δημιουργείται δυναμικά από spine points.
- `#handle-spec`: Λεπτή specular γραμμή (inset highlight) επάνω στη λαβή.
- `#bowl-group`: Τρία ellipses με radial/linear gradients και inner shadow filter.

### Αρχιτεκτονική Παραμόρφωσης
- Προϋπολογισμένο «spine» (δείγματα) -> παράγονται displaced points βάσει έντασης.
- Υπολογίζεται καμπύλωμα με non-linear power (`curvePower`).
- Δημιουργούνται αριστερή/δεξιά ακμή για πλήρες περίγραμμα path.
- Παράλληλο inset path για specular.

### Κύριες Παράμετροι (`script.js`)
| Παράμετρος | Ρόλος | Ενδεικτικό εύρος |
|------------|------|------------------|
| `this.length` | Μήκος λαβής | 320 – 450 |
| `this.widthTop` | Πλάτος κοντά στο μπολ | 34 – 48 |
| `this.widthBottom` | Πλάτος στο άκρο | 12 – 22 |
| `this.samples` | Πυκνότητα καμπύλης | 18 – 40 |
| `this.maxLateral` | Μέγιστη οριζόντια απόκλιση | 35 – 70 |
| `this.curvePower` | Μη γραμμικότητα κάμψης | 1.1 – 1.6 |
| `this.damping` | Ομαλότητα μετάβασης | 0.10 – 0.24 |
| `this.specularInset` | Βάθος specular | 0.30 – 0.55 |

### Anisotropic Brushing Filter (`brushFilter` στο `index.html`)
Χρησιμοποιεί:
- `feTurbulence` με υψηλό `baseFrequency` στο x και χαμηλό στο y (δημιουργία γραμμώσεων).
- `feColorMatrix` + `feGaussianBlur` για εξομάλυνση.
- `feComponentTransfer` (gamma) για αύξηση αντίθεσης.
- `feBlend mode="overlay"` για μίξη grain με το μεταλλικό gradient.

Παράμετροι που μπορείς να ρυθμίσεις:
- `baseFrequency="0.85 0.012"` → πρώτη τιμή: πυκνότητα οριζόντιου grain, δεύτερη: κάθετη παραμόρφωση (μικρή για ισομερείς ραβδώσεις).
- `numOctaves="3"` → περισσότερη πολυπλοκότητα (3–5).
- `stdDeviation="0.35"` στο blur → μειώνει το harshness.
- `feFuncA exponent="0.9"` → χαμηλότερο = πιο επίπεδο, υψηλότερο = πιο contrast.

### Πώς να Αλλάξεις Την Ένταση Brushing
1. Μείωσε `baseFrequency` πρώτο συντελεστή για πιο φαρδιές ραβδώσεις (π.χ. `0.45 0.012`).
2. Αύξησε `stdDeviation` σε `0.5` για πιο soft grain.
3. Άλλαξε `mode="overlay"` σε `soft-light` για πιο subtle αποτέλεσμα.

### Βελτιωτικές Ιδέες
- Dynamic light hotspot (με mouse position → μεταβολή gradient stops).
- Subsurface tint (πολύ ελαφριά μπλε/χρυσή απόχρωση στα άκρα).
- Motion-based micro jitter (μικρή διακύμανση seed στο turbulence κατά την κάμψη).

Αν θέλεις μπορώ να προσθέσω slider panel για real-time tuning αυτών των παραμέτρων.
## ✏ Outline Mode (Γραμμικό Περίγραμμα)
Η τρέχουσα υλοποίηση έχει μετατραπεί σε καθαρό outline:
- Κύριο path: `#spoon-outline`
- Εσωτερικό λεπτό path: `#spoon-outline-inner` (για βάθος)
- Καμπύλες: Quadratic segments για λεία μετάβαση σε μπολ και λαβή.

### Bowl Bend (Οριζόντια + Κατακόρυφη)
Το bowl λυγίζει πλέον και προς τα κάτω (κάθετα) ενώ μετατοπίζεται πλευρικά:
- Οριζόντια μετατόπιση: `bend * maxLateral * bowlShiftFactor * weight` (rim > bottom για φυσική στρέβλωση).
- Κατακόρυφη κάμψη: `|bend| * bowlDownMax * verticalWeight` με πιο έντονη κίνηση στο επάνω χείλος.
- Ο λαιμός (neck) παίρνει ~60% του downward shift για ομαλή ένωση.

Νέες / σχετικές παράμετροι στο `script.js`:
- `bowlShiftFactor` (0.55): Κλιμάκωση οριζόντιας μετακίνησης bowl.
- `bowlDownMax` (38): Μέγιστη καθοδική μετακίνηση rim.
- `curvePower` (1.35): Μη γραμμικότητα στην ένταση.

Fine tuning ιδέες:
- Μείωσε `bowlDownMax` για πιο subtle κάμψη.
- Αύξησε το exponent στο βάρος `verticalNorm` (π.χ. 1.5) για πιο συγκεντρωμένη καθοδική κάμψη στο χείλος.
- Ρύθμισε το blend threshold (t < 0.18) στο handle loop για διαφορετικό μήκος μετάβασης.

### Adaptive Stroke
Το πάχος και η φωτεινότητα του stroke αλλάζουν ελαφρά ανάλογα με την ένταση κάμψης (intensity).
### Dash Animation
Κατά το dramatic bend εφαρμόζεται προσωρινή κλάση `dash-anim` με animated stroke-dasharray.
### Export SVG
Το κουμπί "Export SVG" κατεβάζει αρχείο `spoon-outline-<timestamp>.svg` με την τρέχουσα γεωμετρία.
### Lateral Falloff Λαβής
Η `lateral(t)` (t: 0 top → 1 bottom) χρησιμοποιεί power shaping (`Math.pow(1 - t, 1.25)`) ώστε η κίνηση να μειώνεται ομαλά χωρίς απότομο cutoff.
### Περαιτέρω Ιδέες
- Slider GUI (bend curve, stroke reaction)
- Cubic Bezier refinement στο μπολ
- Ghost trail effect
- Snapshot history gallery

## 🛠 Control Panel (Live Sliders)
Ένα πλωτό panel (επάνω δεξιά) επιτρέπει real-time ρύθμιση παραμέτρων χωρίς reload.

### Sliders
| Όνομα | Περιγραφή | Εύρος |
|-------|-----------|-------|
| curvePower | Μη γραμμικότητα σχήματος κάμψης | 0.9 – 1.8 |
| maxLateral | Μέγιστη οριζόντια μετατόπιση λαβής | 20 – 90 |
| bowlShiftFactor | Κλίμακα οριζόντιας μετατόπισης bowl | 0 – 1 |
| bowlDownMax | Μέγιστη καθοδική κάμψη rim (px) | 0 – 80 |
| downwardExp | Εξισορρόπηση διάχυσης downward από κέντρο rim | 0.6 – 2.0 |
| strokeReactFactor | Ένταση μεταβολής πάχους stroke | 0 – 2 |
| damping | Rate ομαλής προσέγγισης target bend | 0.05 – 0.35 |

### Πώς δουλεύει
Κάθε slider έχει `data-prop` και στον `input` event ενημερώνει την ιδιότητα στο instance. Η ενημέρωση της γεωμετρίας γίνεται άμεσα με `updateOutline` + `applySegmentTransforms` (χωρίς να επαναφέρουμε το smoothing state).

### Προτάσεις Τριμαρίσματος
- Για πιο «ελαστικό» χειρισμό, μείωσε `damping` (π.χ. 0.1) και αύξησε `curvePower`.
- Για πιο subtle bowl, χαμήλωσε `bowlShiftFactor` και `bowlDownMax`.
- Για πιο συγκεντρωμένο downward κοντά στο κέντρο, αύξησε `downwardExp`.

### Ιδέες Επέκτασης
- Preset buttons (Soft, Medium, Extreme).
- Toggle για freeze τρέχον curvature.
- Slider για stroke color temperature.

## 🔬 Advanced Geometry & Profiles
Το επεκταμένο panel παρέχει λεπτομερή έλεγχο γεωμετρίας & καμπυλών.

### Geometry Sliders
| Παράμετρος | Ρόλος |
|-----------|-------|
| bowlCenterY | Κάθετη θέση κέντρου bowl |
| bowlRadiusX / bowlRadiusY | Οριζόντια / κάθετη ακτίνα bowl |
| neckHeight | Ύψος μετάβασης από bowl σε λαβή |
| handleLength | Συνολικό μήκος λαβής |
| handleWidthTop / handleWidthBottom | Πλάτος λαβής στην κορυφή / βάση |
| samples | Πυκνότητα δειγμάτων λαβής (λεπτότητα) |
| baseRefX | Οριζόντια αναφορά (κεντράρισμα) |

### Custom Lateral Profile
Δέχεται λίστα [0..1] τιμών που περιγράφουν βάρη κατά μήκος της λαβής (t=0 κορυφή, t=1 βάση). Παράδειγμα:
```
0, 0.6, 1, 0.85, 0.4, 0.15
```
Εφαρμόζεται με γραμμική παρεμβολή μεταξύ των samples. Αν κενό → procedural power curve.

### Custom Downward Profile
Αντικαθιστά το μαθηματικό `away^downwardExp`. Οι τιμές (0..1) χαρτογραφούν την «απόσταση» από top-center του bowl σε downward ένταση. Παράδειγμα:
```
0, 0.15, 0.45, 0.75, 1
```
Περισσότερα δείγματα = πιο ακριβής έλεγχος.

### Export & Reset
- Export Settings: κατεβάζει JSON με όλες τις τρέχουσες τιμές & προφίλ.
- Reset Geo: επαναφέρει geometry sliders και καθαρίζει προφίλ.

### Συμβουλές Ρύθμισης
- Θέλεις stiff βάση: βάλε χαμηλές τιμές στο τέλος του lateral profile.
- Θέλεις «κοίλη» καθοδική κίνηση: αύξησε early samples στο downward profile και flatten στα μεσαία.
- Αν flicker εμφανιστεί: μείωσε samples ή damping.

## 🌌 Ultra Realistic Mode (WebGL)

Το αρχείο `ultra.html` παρέχει μία Three.js έκδοση με PBR για πολύ πιο ρεαλιστική μεταλλική εμφάνιση.

### Χαρακτηριστικά
- Ενιαία γεωμετρία (lathe bowl + procedural handle) ώστε το bending να είναι ομαλό.
- Runtime bending σε CPU (prototype) – μελλοντική μεταφορά σε vertex shader.
- PBR `MeshPhysicalMaterial` (metalness=1, clearcoat, clearcoatRoughness ρυθμιζόμενα).
- Procedural brushed normal map (πολλαπλές κατευθυντικές noise passes + directional blur) – slider Anisotropy αλλάζει normalScale.
- Fresnel rim boost με `onBeforeCompile` (προσθήκη extra edge specular).
- Προαιρετικό Bloom (UnrealBloomPass) – slider Bloom.
- HDR φόρτωση (κουμπί Load HDR) ή fallback gradient cube (6 planes).
- Exposure, Env Intensity, Pulse Bend, Wireframe, Pause, Tint sliders/buttons.

### Πώς να το Δοκιμάσεις
1. Άνοιξε `ultra.html` (ιδανικά σε localhost server αν θα φορτώσεις HDR).
2. Προαιρετικά πρόσθεσε HDR στο `assets/env/studio.hdr`.
3. Πάτησε Load HDR (status: HDR Loaded) — διαφορετικά θα μείνει στο gradient.
4. Ρύθμισε Bend Strength / Max Angle / Falloff για καμπύλωση.
5. Παίξε με Roughness & Clearcoat για να δεις διαφορές στη λάμψη.

### Βελτιώσεις σε Σχέδιο
- Vertex shader bending (uniform bendCurve αντί για CPU loop).
- Screen Space Reflections (SSR) ή planar probe.
- Δεύτερο normal layer για micro scratches / fingerprints.
- Temporal glints (blue-noise jitter στο specular sampling).
- Node-based anisotropic BRDF για πιο ακριβή elliptical highlight.

### Απόδοση
- Μείωσε Bloom αν δεις πτώση FPS (<0.25).
- Αν χρειαστεί, χαμήλωσε ανάλυση normal map (μέσα στο generateBrushedNormal) σε 128.
- Απενεργοποίησε HDR (Clear HDR) για σταθερότερο προφίλ σε παλαιότερα GPUs.

> Η SVG έκδοση παραμένει για γρήγορο, παραμετρικό 2D / vector export. Η WebGL έκδοση είναι vitrine υψηλής πιστότητας.

