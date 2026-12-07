
const form = document.getElementById("profileForm");

const nameInput = document.getElementById("name");
const bioInput = document.getElementById("bio");
const imageInput = document.getElementById("imageUrl");

const message = document.getElementById("message");
const profileCard = document.getElementById("profileCard");

const profileName = document.getElementById("profileName");
const profileBio = document.getElementById("profileBio");
const profileImage = document.getElementById("profileImage");

const API_URL =
    "https://user-profile-card-generator-cuxz.onrender.com/profile";

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const bio = bioInput.value.trim();
    const image_url = imageInput.value.trim();

    message.textContent = "";
    profileCard.hidden = true;

    // Validate required fields
    if (!name || !bio || !image_url) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    // Validate bio length
    if (bio.length > 200) {
        message.textContent = "Bio must not exceed 200 characters.";
        return;
    }

    // Validate image URL
    if (!image_url.startsWith("https://")) {
        message.textContent = "Image URL must start with https://";
        return;
    }

    try {
        message.textContent = "Generating profile...";

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                bio: bio,
                image_url: image_url
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Unable to create profile.");
        }

        const profile = result.profile;

        // Display user information safely
        profileName.textContent = profile.name;
        profileBio.textContent = profile.bio;

        profileImage.src = profile.image_url;
        profileImage.alt = profile.name;

        profileCard.hidden = false;
        message.textContent = result.message;

    } catch (error) {
        console.error("Error:", error);
        message.textContent =
            "Cannot connect to the server. Please try again.";
    }
});
