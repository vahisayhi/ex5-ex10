export default function SimpleWebsite() {
    return (
        <div className="container-fluid">

            <header className="text-center bg-warning p-3">
                <img src="https://upload.wikimedia.org/wikipedia/commons/6/68/Logo_FPT_Education.png" alt="FPT University" width="350" />

                <div>
                    <span href="#home" className="text-white mx-1">Home</span>
                    <span href="#about" className="text-white mx-1">About</span>
                    <span href="#contact" className="text-white mx-1">Contact</span>
                </div>
            </header>

            <main className="text-center py-4">
                <h2>About</h2>
                <p>This is the about section of the website.</p>

                <h2>Contact</h2>
                <p>For any inquiries, please contact us at example@example.com.</p>
            </main>

            <footer className="text-center bg-warning text-white p-3">
                © 2023 Website. All rights reserved.
            </footer>

        </div>
    )
}