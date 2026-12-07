
const profileForm = document.getElementById("profileForm");
const message = document.getElementById("message");
const profileCard = document.getElementById("profileCard");

profileForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const imageUrl = document.getElementById("imageUrl").value.trim();

    message.textContent = "";
    profileCard.hidden = true;

    if (!name || !bio || !imageUrl) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (bio.length > 200) {
        message.textContent = "Bio must not exceed 200 characters.";
        return;
    }

    if (!imageUrl.startsWith("https://")) {
        message.textContent = "Image URL must start with https://";
        return;
    }

    try {
        const response = await fetch("http://127.0.0.1:5000/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                bio: bio,
                image_url: imageUrl
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Something went wrong.");
        }

        const profile = result.profile;

        document.getElementById("profileName").textContent = profile.name;
        document.getElementById("profileBio").textContent = profile.bio;

        const profileImage = document.getElementById("profileImage");
        profileImage.src = profile.image_url;
        profileImage.alt = profile.name + "'s profile picture";

        profileCard.hidden = false;
        message.textContent = result.message;

    } catch (error) {
        message.textContent = error.message.includes("Failed to fetch")
            ? "Cannot connect to Flask. Please start the backend."
            : error.message;
    }
});
