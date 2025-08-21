# 📋 To-Do List App

A modern **To-Do List application** built with **React.js, Bootstrap, and React Toastify**, designed to manage daily tasks with editable fields, confirmation dialogs, notifications, and smart due date tracking.

---

## ✨ Features

✅ Add, edit, and delete tasks easily
✅ Edit **title, difficulty, and due date** directly from the list
✅ Confirmation dialog before deleting tasks
✅ **Toast notifications** for important actions (update, delete)
✅ Badges for **Overdue**, **Today**, and **Completed** tasks with different colors
✅ Double-click task to enter edit mode
✅ **✏️ Edit icon** changes to **✔️ Save** while editing
✅ **❌ Delete icon** changes to cancel when editing

---

## 🖼️ UI Highlights

* Task list with **difficulty & due date badges**
* **Edit mode** with input, select, and date picker
* **Toast notifications** for feedback
* **Confirmation modal** before deleting

---

## 🛠️ Tech Stack

* [React.js](https://react.dev/) – Frontend framework
* [Bootstrap 5](https://getbootstrap.com/) – UI styling
* [React Toastify](https://fkhadra.github.io/react-toastify/introduction) – Notifications
* React Context API + Reducer – State management

---

## 📦 Installation & Setup

Clone the repo and run the app locally:

```bash
# Clone the repo
git clone https://github.com/username/todo-app.git

# Go into the project folder
cd todo-app

# Install dependencies
npm install

# Run the app
npm start
```

The app will run at `http://localhost:3000/`

---

## 📂 Project Structure

```
src/
 ├── components/
 │    └── TodoItem.jsx       # Task item component
 ├── context/
 │    ├── TodoContext.jsx    # Context for task state
 │    └── ConfirmContext.jsx # Context for confirmation modal
 ├── reducers/
 │    └── todoReducer.js     # Reducer (ADD, TOGGLE, UPDATE, REMOVE)
 ├── utils/
 │    └── constants.js       # Constants (e.g. DIFFICULTY levels)
 ├── App.jsx                 # Root component
 └── main.jsx                # Entry point + Providers
```

---

## ⚙️ How to Use

1. Add a new task via the input field.
2. Check the **checkbox** to mark as completed → task gets crossed out.
3. **Double-click** a task to edit it.
4. Click **✏️ Edit icon** → switches to **✔️ Save icon**.
5. Click **❌ icon** → delete (with confirmation) or cancel if editing.
6. Difficulty badges: `Easy`, `Medium`, `Hard`.
7. Due date badges:

   * 🔴 **Overdue** = date passed
   * 🟡 **Today** = due today
   * 🔵 **Upcoming** = future date
   * 🟢 **Completed** = task done

---

## 📌 Notes

* Difficulty options are stored in `utils/constants.js`
* Toast notifications are configured in `App.jsx` via `ToastContainer`

---

## 📜 License

This project is free to use for learning, modification, or further development.
