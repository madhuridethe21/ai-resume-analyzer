import Navbar from "../components/Navbar";
import {useState} from "react";
import FileUploader from "../components/FileUploader";

const Upload = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusText, setStatusText] = useState('');
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
    }
    return (<main className="lbg-[url('/images/bg-main.svg')] bg-cover]">
            <Navbar/>
            <section className="main-section">
                <div className='page-heading'>
                    <h1>Smart feedback for your dream job</h1>
                    {isProcessing ? (
                        <>
                            <h2>{statusText}</h2>
                            <img src="/images/resume-scan.gif" className="w-full"/>
                        </>
                    ) : (
                        <h2>
                            Drop your Resume for an ATS score and improvement tips
                        </h2>
                    )}
                    {
                        !isProcessing && (
                            <form id='upload-form' onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
                                <div className="form-div">
                                    <label htmlFor="Company-name">Company Name</label>
                                    <input type="text" name="company-name" id="Company-name" placeholder="Company Naame" />
                                </div>
                                <div className="form-div">
                                    <label htmlFor="job-title">Job Title</label>
                                    <input type="text" name="job-title" id="job-title" placeholder="Job Title" />
                                </div>
                                <div className="form-div">
                                    <label htmlFor="job-description">Job Title</label>
                                    <input type="text" name="job-description" id="job-description" placeholder="Job Description" />
                                </div>
                                <div className="form-div">
                                    <label htmlFor="uploader">Upload Resume</label>
                                    <FileUploader />
                                </div>
                                <button className="primary-button" type="submit">Analyze Resume</button>
                            </form>
                        )

                    }

                </div>
            </section>
        </main>

    )
}
export default Upload;