import React, { useState, useEffect, useMemo  } from "react";
import { useTypewriter , Cursor } from "react-simple-typewriter";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Container, Nav } from 'react-bootstrap';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faTwitter, faGithub, faInstagram } from '@fortawesome/free-brands-svg-icons';



const CustomNavbar = () => {



    return (
        <>
            <Navbar expand="lg" className=" bg-dark fixed-top" style={{height:"60px",opacity:"0.8"}}>
                <Container className="" >
                    <Navbar.Brand href="#" className="text-light" style={{ fontSize: "32px", fontWeight: "bolder" }}>Portfolio</Navbar.Brand>
                    <Navbar.Toggle aria-controls="navbarScroll" className="bg-light mb-2" />
                    <Navbar.Collapse id="navbarScroll" className="">

                        <Nav
                            className="ms-auto my-2 my-lg-0 mt-2 "
                            style={{ maxHeight: '600px' }}
                            navbarScroll
                        >
                            <Nav.Link href="#home"  style={{ fontSize: "20px" }} className="mt-1 me-1 text-light">Home</Nav.Link>
                            <Nav.Link href="#skills" style={{ fontSize: "20px" }} className="mt-1  me-1 text-light">Skills</Nav.Link>
                            <Nav.Link href="#projects" style={{ fontSize: "20px" }} className="mt-1  me-1 text-light ">Projects</Nav.Link>

                            <div className="d-flex gap-2 ms-lg-2 ">


                                <div className="d-flex gap-2 ms-lg-2 mt-2 me-2 ">
                                    <div className="text-center mx-1 dwayer"   >
                                        <FontAwesomeIcon className="mt-2 " icon={faFacebook} style={{ fontSize: "27px" }} />
                                    </div>

                                    <div className="text-center mx-2 dwayer "   >
                                        <FontAwesomeIcon className="mt-2" icon={faTwitter} style={{ fontSize: "27px" }} />
                                    </div>

                                    <div className="text-center  mx-2 dwayer"   >
                                        <FontAwesomeIcon className="mt-2" icon={faInstagram} style={{ fontSize: "27px" }} />
                                    </div>

                                    <div className="text-center mx-2 dwayer"   >
                                   <FontAwesomeIcon className="mt-2 " icon={faGithub} style={{ fontSize: "27px" }} />
                                    </div>
                                </div>

                            </div>
                        </Nav>
                                <button className=" btn-outline-dark fw-bold px-3 py-2 rounded-0 fs-5 connectbtn mx-4">  Let's Connect    </button>

                    </Navbar.Collapse>
                </Container>
            </Navbar>
        
        </>
    );
};

export default CustomNavbar;