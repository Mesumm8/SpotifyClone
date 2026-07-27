# 🎵 Spotify Clone (React + Tailwind CSS)

# A modern, responsive Spotify-inspired web application built with **React** and **Tailwind CSS**. This project showcases dynamic album charts, popular song feeds, custom audio playback components, and seamless UI layouts.

---

# 📸 Preview

# *(Add a screenshot of your app here once hosted, e.g., `![App Preview](./preview.png)`)*

---

# ✨ Features

# * **Featured Charts & Playlists:** Dynamically rendered album collections using modular React components.
# * **Today's Biggest Hits:** Horizontally scrollable song tracks with detailed metadata (cover art, title, description, and duration).
# * **Modern UI/UX:** Styled with Tailwind CSS for clean spacing, custom horizontal scrolling (`overflow-auto`), and smooth layouts.
# * **Reusable Architecture:** Component-based design utilizing flexible props (`AlbumItem`, `SongItem`, `NavBar`).

---

# 🛠️ Tech Stack

# * **Frontend Framework:** React.js (Vite / CRA)
# * **Styling:** Tailwind CSS
# * **Icons & Assets:** Custom asset management (`assets.js`)

---

# 📁 Project Structure

# ```text
# ├── src/
# │   ├── assets/
# │   │   └── assets.js          # Albums and songs dummy data/media assets
# │   ├── components/
# │   │   ├── NavBar.jsx         # Top navigation bar
# │   │   ├── AlbumItem.jsx      # Individual album card component
# │   │   ├── SongItem.jsx       # Individual song card component
# │   │   └── DisplayHome.jsx    # Main home page layout feeding albums & songs
# │   ├── App.jsx                # Main application component
# │   └── main.jsx               # Application entry point
# └── README.md
# ```

---

# 🚀 Getting Started

# ### Prerequisites
# Make sure you have **Node.js** installed on your machine.

# ### Local Setup
# 1. Clone the repository:
#    ```bash
#    git clone [https://github.com/your-username/spotify-clone.git](https://github.com/your-username/spotify-clone.git)
#    ```
# 2. Navigate into the directory:
#    ```bash
#    cd spotify-clone
#    ```
# 3. Install dependencies:
#    ```bash
#    npm install
#    ```
# 4. Start the development server:
#    ```bash
#    npm run dev
#    ```

---

# 💡 Code Highlights

# ### Dynamic Mapping (`DisplayHome.jsx`)
# Renders grid feeds seamlessly from data models:

# ```jsx
# <div className='flex overflow-auto'>
#   {songsData.map((item, index) => (
#     <SongItem # desc="{item.desc}" id="{item.id}" image="{item.image}" key="{index}" name="{item.name}"/>
#   ))}
# </div>
# ```

---

# 📄 License

# Distributed under the MIT License. See `LICENSE` for details.