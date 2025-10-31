import { Briefcase, Code, User } from "lucide-react"


export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            {" "}
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
                    About <span className="text-primary"> Me</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl font-semibold">
                            Passionate Web Developer & Bug Bounty Hunter
                        </h3>

                        <p className="text-muted-foreground">
                            I thrive at the intersection of creativity and curiosity—designing modern, responsive websites and diving deep into penetration testing to uncover hidden vulnerabilities. 
                        </p>

                        <p className="text-muted-foreground">
                            Whether I’m building seamless user experiences or exploring the security landscape, I’m driven by a passion for learning, problem-solving, and making the web a safer, more engaging place for everyone.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button">
                                {" "}
                                Get In Touch
                            </a>

                            <a 
                                href="" 
                                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-privary/10 transition-colors duration-300"
                            >
                                {" "}
                                Download CV
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Code className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left ">
                                    <h4 className="font-semibold text-lg"> Web Development </h4>
                                    <p className="text-muted-foreground">
                                        Creating responsive websites and web applications with modern frameworks.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <User className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left ">
                                    <h4 className="font-semibold text-lg"> Bug Bounty Hunting </h4>
                                    <p className="text-muted-foreground">
                                        Identifying and exploiting vulnerabilities in web applications to improve security.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="gradient-border p-6 card-hover">
                            <div className="flex items-start gap-4">
                                <div className="p-3 rounded-full bg-primary/10">
                                    <Briefcase className="h-6 w-6 text-primary" />
                                </div>
                                <div className="text-left ">
                                    <h4 className="font-semibold text-lg"> Network Management </h4>
                                    <p className="text-muted-foreground">
                                        Protecting networks and data by  implementing effective cyber security solutions.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}