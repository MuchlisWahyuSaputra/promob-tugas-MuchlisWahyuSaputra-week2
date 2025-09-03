# HelloWorld - React Native Project
## Week 2: React Native Fundamentals - Core Components & Styling

**Nama:** Muchlis Wahyu Saputra  
**NIM:** 10231054  
**Mata Kuliah:** Pemrograman Mobile (SI2515045)  
**Program Studi:** Sistem Informasi  
**Institusi:** Institut Teknologi Kalimantan

---

## 🎯 Project Overview

Project ini adalah implementasi Week 2 React Native Fundamentals yang mencakup:
- Core Components exploration (View, Text, ScrollView, Image)
- StyleSheet implementation dan styling best practices
- Personal Profile Card dengan design yang menarik
- Calculator layout dengan flexbox
- Responsive design principles

---

## 📁 Project Structure

```
HelloWorld/
├── app/
│   └── (tabs)/
│       ├── index.tsx          # Main Profile Card (Week 2)
│       ├── index_week1.tsx    # Week 1 Backup
│       ├── calculator.tsx     # Calculator Layout
│       └── explore.tsx        # Explore Tab
├── screenshots/               # Project Screenshots
├── WEEK2_REPORT.md           # Detailed Week 2 Report
├── package.json              # Dependencies
└── README.md                 # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI (`npm install -g @expo/cli`)
- Expo Go app on your mobile device

### Installation
```bash
# Navigate to project directory
cd ReactNativeProjects/HelloWorld

# Install dependencies
npm install

# Start development server
npx expo start --tunnel
```

### Running the App
1. Scan QR code dengan Expo Go app
2. App akan load di device Anda
3. Navigate ke tab "Home" untuk melihat Profile Card
4. Navigate ke tab "Calculator" untuk melihat Calculator Layout

---

## 📱 Features Implemented

### 1. Personal Profile Card
- **Avatar:** Circular design dengan inisial "MWS" yang personal
- **Personal Info:** Nama, NIM, Program Studi Sistem Informasi, Institut Teknologi Kalimantan
- **Statistics:** Semester, Mata Kuliah, Target IPK 4.0
- **Bio:** Personal description yang relevan dengan program studi Sistem Informasi
- **Skills:** 9 technical skills dengan modern tag design (termasuk Svelte)
- **Education:** Current courses yang relevan dengan program studi

### 2. Calculator Layout
- **Display:** Large display area untuk numbers
- **Button Grid:** 5 rows dengan proper spacing
- **Number Buttons:** 0-9 dengan consistent styling
- **Operator Buttons:** Mathematical operators dengan orange theme
- **Dark Theme:** Professional black background

### 3. Core Components Demo
- **View Component:** Layout structure exploration
- **Text Styling:** Various typography variations
- **ScrollView:** Scrollable content implementation
- **Flexbox Layout:** Responsive design principles

---

## 🎨 Design Features

### Color Scheme
- **Primary:** #3498db (Blue)
- **Text Primary:** #2c3e50 (Dark Blue)
- **Text Secondary:** #7f8c8d (Gray)
- **Background:** #f8f9fa (Light Gray)
- **Accent:** #1976d2 (Blue)

### Typography
- **Hierarchy:** Consistent font sizes (16px - 30px)
- **Weights:** Bold, Semi-bold, Medium, Regular
- **Spacing:** Proper line-height dan margins

### Layout
- **Card Design:** Modern card-based UI dengan shadows
- **Responsive:** Flexbox layout untuk berbagai device sizes
- **Spacing:** Consistent margins dan padding system
- **Avatar Design:** Inisial "MW" dengan circular background dan personal styling

---

## 🔧 Technical Details

### React Native Components Used
- `View` - Container elements
- `Text` - Text display dengan styling dan emoji support
- `ScrollView` - Scrollable content wrapper
- `Image` - Image display (prepared for future use)

### Styling Approach
- **StyleSheet.create()** untuk performance optimization
- **Flexbox** untuk responsive layout
- **Shadow & Elevation** untuk depth effects
- **Border Radius** untuk modern design
- **Emoji Integration** untuk personal touch

### Platform Considerations
- **iOS:** shadowColor, shadowOffset, shadowOpacity, shadowRadius
- **Android:** elevation untuk shadow effects
- **Cross-platform:** borderRadius, backgroundColor, padding, margin

---

## 📊 Week 2 Requirements Status

### ✅ Completed Requirements
- [x] Personal Data (Nama, NIM, Program Studi Sistem Informasi, Institut Teknologi Kalimantan, Avatar dengan emoji)
- [x] Custom Stats (Semester, Mata Kuliah, Target IPK 4.0)
- [x] Bio & Skills (9 skill tags, personal description, termasuk Svelte)
- [x] Styling Requirements (Color scheme, shadows, responsive)
- [x] Core Components Exploration
- [x] Calculator Layout Implementation

### 🎯 Bonus Features
- [x] Enhanced Visual Design dengan shadows
- [x] Education Section dengan current courses yang relevan:
  - Pemrograman Mobile (SI2515045)
  - Penggalian Data (SI2515046)
  - Keamanan Sistem Informasi (SI2515047)
- [x] Professional color palette
- [x] Responsive layout untuk berbagai devices
- [x] Emoji avatar icon 👨‍💻 yang representatif

---

## 📸 Screenshots

Screenshots tersedia di folder `screenshots/`:
- Profile Card implementation dengan update terbaru
- Calculator layout
- Week 1 backup comparison

---

## 🚧 Troubleshooting

### Common Issues
1. **Metro bundler error:** Restart dengan `npx expo start --clear`
2. **QR code tidak scan:** Pastikan device dan computer dalam network yang sama
3. **App tidak load:** Check internet connection untuk tunnel mode

### Development Tips
- Gunakan `--tunnel` flag untuk testing di device fisik
- Restart Expo Go app jika ada perubahan yang tidak terlihat
- Check console untuk error messages

---

## 📚 Learning Resources

- [React Native Documentation](https://reactnative.dev/)
- [StyleSheet API](https://reactnative.dev/docs/stylesheet)
- [Flexbox Layout](https://reactnative.dev/docs/flexbox)
- [Core Components](https://reactnative.dev/docs/components-and-apis)
- [Emoji Support](https://emojipedia.org/)

---

## 🔄 Next Steps

### Week 3 Preparation
- State Management dengan useState
- User Input handling
- Form implementation
- Interactive components

### Project Enhancements
- Add actual calculator functionality
- Implement image avatar (replace emoji)
- Add animations dan transitions
- Dark mode support

---

## 📝 Documentation

- **WEEK2_REPORT.md** - Detailed implementation report dengan update terbaru
- **Code Comments** - Inline documentation dalam source code
- **Screenshots** - Visual documentation

---

## 🤝 Contributing

Project ini dibuat untuk pembelajaran React Native fundamentals. Feedback dan suggestions welcome!

---

## 🔄 Recent Updates

### Profile Card Updates (Latest)
- ✅ Program Studi: Sistem Informasi
- ✅ Institusi: Institut Teknologi Kalimantan
- ✅ Target IPK: 4.0
- ✅ Skills: Svelte menggantikan Java
- ✅ Current Courses: Penggalian Data & Keamanan Sistem Informasi
- ✅ Avatar: Inisial "MWS" dengan styling yang personal
- ✅ Tab Navigation: Icon yang lebih representatif (person.crop.circle.fill)

---

*Project ini dibuat sebagai bagian dari mata kuliah Pemrograman Mobile di Institut Teknologi Kalimantan.*
