
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


import "./HeroSection.css";
import { MainGuidelineContext } from "../../../Contexts/MainGuidelineContext/MainGuidelineContext";
import { InteractionContext } from "../../../Contexts/InteractionContext/InteractionContext";

const HeroSection = () => {
    const navigate = useNavigate();
    const {setIsMainGuideline,setSelectedMainGuideline,setIsTutorialMode} = useContext(MainGuidelineContext);
    const { isTouchDevice } = useContext(InteractionContext);

    const [isSigningIn, setIsSigningIn] = useState(false);
    const [signInError, setSignInError] = useState("");

    const enterFullscreen = async () => {
        if (!isTouchDevice) return;
        if (document.fullscreenElement) return;

        try {
            await document.documentElement.requestFullscreen?.();
        } catch (error) {
            console.log("Fullscreen unavailable:", error);
        }
    };

    const handleGuestSignIn = async () => {
        if (isSigningIn) return;

        setIsSigningIn(true);
        setSignInError("");

        // Must be initiated directly from the button click.
        // Fullscreen is optional; authentication still proceeds.
        enterFullscreen();

        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/auth/guest-signin`,
                {
                    message: "A guest user clicked Sign In As Guest.",
                },
                {
                    withCredentials: true,
                }
            );

            console.log("Backend response:", response.data);

            // Preserve your existing tutorial startup behaviour
            setIsMainGuideline(true);
            setSelectedMainGuideline(2);
            setIsTutorialMode(true);

            // Enter the lab only after successful authentication
            navigate("/lab");

        } catch (error) {
            console.error(
                error.response?.data?.message ||
                "Could not contact the server."
            );

            setSignInError(
                error.response?.data?.message ||
                "Guest sign-in failed. Please try again."
            );

        } finally {
            setIsSigningIn(false);
        }
    };

    return (
        <div className="hero-section-contianer">
            <div className="hero-content">
                <img src="/ShortLogo2.webp" alt="SkillMate3D logo" />

                <h1>
                    SkillMate<span>3D</span>
                </h1>

                <p>
                    Say goodbye to boring lessons and hello
                    to a world where learning comes to life!
                </p>

                <button
                    type="button"
                    onClick={handleGuestSignIn}
                    disabled={isSigningIn}
                >
                    {isSigningIn
                        ? "Signing In..."
                        : "Let's Experiment!"}
                </button>

                {signInError && (
                    <p role="alert" className="hero-signin-error">
                        {signInError}
                    </p>
                )}
            </div>

            <div className="hero-section-image-container">
                <img src="/herobg.webp" alt="SkillMate3D virtual lab" />
            </div>
        </div>
    );
};

export default HeroSection;
