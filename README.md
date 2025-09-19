# defectMobile
Defect tracker mobile app
Defect Tracker Mobile
Summary
A React Native mobile app for employees to log in and view assigned projects.It sends live location updates to the admin web app for real-time tracking.
Description
Employees log in using their name and access code to access a project dashboard.Live location is shared with the admin web app, with a logout option included.
Features

Employee Login: Employees log in using their name and access code.
Employee Dashboard: Displays assigned projects with details like project ID, name, role, description, and duration.
Live Location Tracking: Periodically sends employee location to Firestore for admin monitoring in the web app.
Logout: Allows employees to log out and return to the login screen.

Prerequisites

Node.js (v14 or higher)
npm or yarn
Expo CLI (npm install -g expo-cli)
Firebase account with Firestore enabled
A mobile device or emulator (iOS/Android)
The Defect Tracker web app for admin location tracking

Setup Instructions

Clone the Repository:
git clone <repository-url>
cd defect-tracker-mobile


Install Dependencies:
npm install

or
yarn install


Configure Firebase:

Create a Firebase project at Firebase Console.
Enable Firestore in your Firebase project.
Copy your Firebase configuration and update the firebase/config.js file with your credentials:const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-auth-domain",
  projectId: "your-project-id",
  storageBucket: "your-storage-bucket",
  messagingSenderId: "your-messaging-sender-id",
  appId: "your-app-id"
};




Install Additional Dependencies:

Install Expo Router for navigation:npm install expo-router


Install Expo Location for live location tracking:npm install expo-location


Install Firebase SDK:npm install firebase




Run the Application:
npx expo start


Use the Expo Go app on your mobile device to scan the QR code, or run on an emulator.
The app will be accessible on your device or emulator.



Folder Structure
defect-tracker-mobile/
├── app/
│   ├── index.js         # Employee login screen
│   ├── dashboard.js     # Employee dashboard with project list and location tracking
├── firebase/
│   └── config.js        # Firebase configuration and initialization
├── package.json         # Project dependencies and scripts
└── ...

Usage
Employee Interface

Login: Open the app, enter your Employee Name and Access Code, and press "Login". If valid, you'll be redirected to the dashboard.
Dashboard: View your assigned projects in a list with details (Project ID, Name, Role, Description, Duration). If no projects are assigned, a message is displayed.
Live Location: Upon login, the app requests location permissions and sends your location (latitude, longitude) to Firestore every 30 seconds. This data is accessible in the admin web app's locations collection.
Logout: Press the "Logout" button on the dashboard to return to the login screen.

Firebase Firestore Integration

Collections Used:

employees: Stores employee data (name, accessCode, etc.) for login validation.
assignments: Stores project assignments (employeeId, projectId, projectName, role, description, duration) for the dashboard.
locations: Stores live location data (employeeId, lat, lng, updatedAt) sent from the mobile app.


Location Updates: The app updates the locations collection with the employee's ID, latitude, longitude, and timestamp every 30 seconds, which the admin web app (LiveLocation.js) can display.


Notes

Ensure the Firebase configuration in config.js matches the web app's configuration for seamless integration.
The app uses Expo Router for navigation, so ensure the folder structure aligns with Expo's file-based routing (app/ directory).
Location tracking requires foreground location permissions. Users must grant permission for location updates to work.
Secure your Firebase configuration by using environment variables in production (e.g., .env file).
The admin web app (referenced in the structure) must be running to view live location data in the LiveLocation component.

Contributing
Submit issues or pull requests for enhancements or bug fixes. Follow React Native coding conventions and include tests where applicable.
License
This project is licensed under the MIT License.