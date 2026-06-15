import react, { useState, useEffect } from "react"
import Button from 'react-bootstrap/Button';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import p1 from "../component/img/pp1.png"
import p2 from "../component/img/p2.jfif"
import p3 from "../component/img/fashion.png"
import p4 from "../component/img/port.png"
import p5 from "../component/img/narc.png"
const Projects = () => {

    const projdata = [
        { img: p3, title: "Project 1", head: "simble desighn html/css/" },
        { img: p1, title: "Project 2", head: "simble desighn html/css/bootstrap " },
        { img: p2, title: "Project 3", head: "Desighned with html/bootstrap/JS" },
        { img: p5, title: "Project 4", head: "simble desighn React/bootstrap/JS" },

        { img: p4, title: "Project 5", head: "simble desighn React/bootstrap/JS " },

    ]

    const [actions, setactions] = useState("first")


    return (
        <>
            <br />
            <br />




            <div className="bg-dark " id="projects" style={{ overflow: "hidden" }}>

                <div className="d-flex justify-content-center mt-3">
                    <ButtonGroup aria-label="Basic example ">
                        <Button variant="secondary" type="button"
                            className={`btn ${actions === "first" ? "btn-warning" : "btn-primary"}`}
                            onClick={() => setactions("first")}
                        >
                            First Section</Button>


                        <Button variant="secondary" type="button"
                            className={`btn ${actions === "second" ? "btn-warning" : "btn-primary"}`}
                            onClick={() => setactions("second")}
                        >
                            Second Section</Button>
                    </ButtonGroup>
                </div>

                <br />



                <div className="container-fluid">

                    {actions === "first" && (<>   <h3 className="text-light text-center "> Projects</h3>
                        <h5 className="text-light text-center "> My name is Mohamed Nasser ,I live in Cairo,These are some of my projects</h5>
                        <div className="row gap-5 justify-content-center mt-5">


                            {projdata.map((item, index) => (
                                <div className="col-9 col-sm-6 col-md-4 col-lg-3 bg-warning p-0 holder mb-3" style={{ height: "200px", position: "relative", overflow: "hidden" }}>

                                    <div className="w-100 h-100" style={{ overflow: "hidden", zIndex: "1" }}>

                                        <img src={item.img} className="w-100 h-100" style={{ objectFit: "cover" }} />
                                    </div>

                                    <div className="projoverlay ">
                                        <h3 className="text-light text-center mt-5 "> {item.title}</h3>


                                        <h6 className="text-light text-center  "> {item.head}</h6>
                                    </div>

                                </div>
                                
                            ))}


                        </div> </>)}


                    {actions === "second" && (
                        <> <div className=" " style={{}}>

                            <div className=" container-fluid bg-light secondsection-background" >


                                <h3 className="fs-1 text-center">Get in touch</h3>
                                <form className="container ">
                                    <br />
                                    <div className="row justify-content-center mb-3">
                                        <div className="col-md-4">
                                            <input type="text" className="form-control form-control-sm" placeholder="First name" style={{ height: "40px", borderRadius: "10px" }} />
                                        </div>
                                        <div className="col-md-4">
                                            <input type="text" className="form-control form-control-sm" placeholder="Second Name" style={{ height: "40px", borderRadius: "10px" }} />
                                        </div>
                                    </div>

                                    <div className="row justify-content-center mb-3">
                                        <div className="col-md-4">
                                            <input type="text" className="form-control form-control-sm" placeholder="email adress" style={{ height: "40px", borderRadius: "10px" }} />
                                        </div>
                                        <div className="col-md-4">
                                            <input type="text" className="form-control form-control-sm" placeholder="phone no" style={{ height: "40px", borderRadius: "10px" }} />
                                        </div>
                                    </div>

                                </form>


                               
                                <div className="d-flex flex-column align-items-center">
                                    <FloatingLabel controlId="floatingTextarea2" label="message" className="col-md-5 mb-3">
                                        <Form.Control as="textarea" placeholder="Leave a comment here" style={{ height: '130px' }} />
                                    </FloatingLabel>

                                    <button className="btn btn-warning px-3">Send</button>
                                </div>

                                <br />
                                <br />
                                <br />
                            </div>

                        </div> </>

                    )}


                </div>


            </div>
        </>
    )
}

export default Projects