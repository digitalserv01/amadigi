'use client'
import React from 'react';
import { Laptop, MessageCircle, Mail, Check, X, Globe, MapPin, Phone } from 'lucide-react';


export default function Home() {
    return (
        <>
            <a onClick={() => window.fbq && window.fbq('track', 'contact')} href="https://wa.me/+212699020158/">
                <div className="bot-wtsp"><MessageCircle size={32} color="white" /></div>
            </a>

            <div className="loader-wrapper">
                <img className="logoload" alt="logo hicham.tech" src="/wp-content/themes/flatsome/myhomepage/img/logo.png" />
                <span className="loader"><span className="loader-inner"><img src="/wp-content/themes/flatsome/myhomepage/img/gif.gif" /></span></span>
            </div>

            <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top" id="sideNav">

                <a className="navbar-brand js-scroll-trigger" href="#page-top">
                    <span className="d-none d-lg-block">
                        <img className="img-fluid img-profile rounded-circle mx-auto mb-2" alt="Abdenour TEGGOUR" src="/wp-content/themes/flatsome/myhomepage/img/profile.webp" />
                    </span>
                </a>

                <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <a className="nav-link js-scroll-trigger" href="#about">A propos</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link js-scroll-trigger" href="#experiences">Experiences</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link js-scroll-trigger" href="#portfolio">Portfolio</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link js-scroll-trigger" href="https://www.amadigiconseils.com/blog">Blog</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link js-scroll-trigger" href="#skills">Compétences</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link js-scroll-trigger" href="#contact">Contact</a>
                        </li>
                    </ul>
                </div>
            </nav>

            <div className="container-fluid p-0">
                <section className="resume-section p-3 p-lg-5 d-flex d-column" id="about">
                    <div className="my-auto white">
                        <div className="subheading mb-0">
                            <span className="white" style={{ fontSize: '33px', fontWeight: 300, height: '46px' }}>
                                Abdenour TEGGOUR
                            </span>
                        </div>

                        <h1 className="mb-5 white">Développeur Web Freelance</h1>

                        <p className="mb-5" style={{ margin: '0 auto', maxWidth: '600px' }}>
                            Je suis Développeur Web Freelance, titulaire du Master en Ingénierie des Systèmes Informatiques, passionné par le Developpement web. J'ai créé ce site pour que vous puissiez me connaître personnellement, ma carrière en tant développeur web et formateur
                            en informatique, mon portfolio et bien plus encore. Enjoy !
                            <br />
                        </p>
                        <ul className="list-inline list-social-icons mb-0">
                            <li className="list-inline-item">
                                <a href="https://wa.me/+212699020158/" target="_blank">
                                    <MessageCircle size={40} className="text-black inline p-1" />
                                </a>
                            </li>
                            <li className="list-inline-item">
                                <a href="mailto:cm.com@yahoo.com" target="_blank">
                                    <Mail size={40} className="text-black inline p-1" />
                                </a>
                            </li>
                        </ul>
                    </div>
                </section>

                <section className="resume-section p-3 p-lg-5" id="experiences">
                    <div className="row my-auto">
                        <div className="col-12">
                            <h2 className="text-center">Experiences</h2>
                            <div className="mb-5 heading-border"></div>
                        </div>
                        <div className="resume-item col-md-6 col-sm-12">
                            <div className="card mx-0 p-4 mb-5" style={{ borderColor: '#1a1b36', boxShadow: '2px 2px 2px rgba(0, 0, 0, 0.21)' }}>
                                <div className="resume-content mr-auto">
                                    <h4 className="mb-3">
                                        <Laptop className="mr-3 text-primary" />Software Engineer chez Capgemini
                                    </h4>
                                    <p>
                                        Développeur Full-Stack (Symfony - Drupal - VueJS)
                                    </p>
                                </div>
                                <div className="resume-date text-md-right">
                                    <span className="text-primary">Depuis Septembre 2020</span>
                                </div>
                            </div>
                        </div>
                        <div className="resume-item col-md-6 col-sm-12">
                            <div className="card mx-0 p-4 mb-5" style={{ borderColor: '#ffc107', boxShadow: '2px 2px 2px rgba(0, 0, 0, 0.21)' }}>
                                <div className="resume-content mr-auto">
                                    <h4 className="mb-3">
                                        <Laptop className="mr-3 text-warning" />Développeur web en freelance
                                    </h4>
                                    <p>
                                        Réalisation d’un site Web (vitrine ou e-commerce) & des applications Web.
                                    </p>
                                </div>
                                <div className="resume-date text-md-right">
                                    <span className="text-primary">Depuis Février 2018</span>
                                </div>
                            </div>
                        </div>
                        <div className="resume-item col-md-6 col-sm-12">
                            <div className="card mx-0 p-4 mb-5" style={{ borderColor: '#17a2b8', boxShadow: '2px 2px 2px rgba(0, 0, 0, 0.21)' }}>
                                <div className="resume-content mr-auto">
                                    <h4 className="mb-3">
                                        <Laptop className="mr-3 text-info" /> Développeur Web à Digital virgo
                                    </h4>
                                    <p>
                                        Réalisation des Landing Pages et des applications web from sratch en PHP.
                                    </p>
                                </div>
                                <div className="resume-date text-md-right">
                                    <span className="text-primary">Octobre 2019 - Septembre 2020</span>
                                </div>
                            </div>
                        </div>

                        <div className="resume-item col-md-6 col-sm-12">
                            <div className="card mx-0 p-4 mb-5" style={{ borderColor: '#28a745', boxShadow: '2px 2px 2px rgba(0, 0, 0, 0.21)' }}>
                                <div className="resume-content mr-auto">
                                    <h4 className="mb-3">
                                        <Laptop className="mr-3 text-success" />développeur JAVA à LEONI
                                    </h4>
                                    <p>
                                        Conception et réalisation d’une application de gestion des opérateurs en JAVA au sein de LEONI Casablanca.
                                    </p>
                                </div>
                                <div className="resume-date text-md-right">
                                    <span className="text-primary">Mai 2016 - Juillet 2016</span>
                                </div>
                            </div>
                        </div>
                        <div className="resume-item col-md-6 col-sm-12">
                            <div className="card mx-0 p-4 mb-5" style={{ borderColor: '#1a1b36', boxShadow: '2px 2px 2px rgba(0, 0, 0, 0.21)' }}>
                                <div className="resume-content mr-auto">
                                    <h4 className="mb-3">
                                        <Laptop className="mr-3 text-primary" />Formateur en programmation web à l'ESGI
                                    </h4>
                                    <p>
                                        Formateur dans l'Ecole des Sciences de Gestion et d'Informatiques en Programmation web (HTML, CSS, PHP/MySQL).
                                    </p>
                                </div>
                                <div className="resume-date text-md-right">
                                    <span className="text-primary">Janvier 2016 - Avril 2016</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="resume-section p-3 p-lg-5 d-flex flex-column" id="portfolio">
                    <div className="row my-auto">
                        <div className="col-12">
                            <h2 className="text-center">Portfolio</h2>
                            <div className="mb-5 heading-border"></div>
                        </div>
                        <div className="col-md-12">
                            <div className="port-head-cont">
                                <button className="btn btn-general btn-green filter-b" data-filter="all">
                                    Toutes les réalisations
                                </button>
                                <button className="btn btn-general btn-green filter-b" data-filter="website">
                                    Websites
                                </button>
                                <button className="btn btn-general btn-green filter-b" data-filter="lp">
                                    Landing Pages
                                </button>
                                <button className="btn btn-general btn-green filter-b" data-filter="ecom">
                                    E-commerce
                                </button>
                                <button className="btn btn-general btn-green filter-b" data-filter="web-app">
                                    Applications Web
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="row my-auto">
                        <div className="col-sm-4 portfolio-item filter website">
                            <a className="portfolio-link" href="#portfolioModal10" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-10.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter ecom website">
                            <a className="portfolio-link" href="#portfolioModal15" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-15.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter ecom website">
                            <a className="portfolio-link" href="#portfolioModal18" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-18.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter ecom website">
                            <a className="portfolio-link" href="#portfolioModal19" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-19.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter website lp">
                            <a className="portfolio-link" href="#portfolioModal2" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-2.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter ecom website">
                            <a className="portfolio-link" href="#portfolioModal3" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-3.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter ecom website">
                            <a className="portfolio-link" href="#portfolioModal13" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-13.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter lp website">
                            <a className="portfolio-link" href="#portfolioModal14" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-14.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter ecom website">
                            <a className="portfolio-link" href="#portfolioModal12" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-12.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter lp website">
                            <a className="portfolio-link" href="#portfolioModal4" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-4.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter ecom website">
                            <a className="portfolio-link" href="#portfolioModal5" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-5.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter website web-app">
                            <a className="portfolio-link" href="#portfolioModal6" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-6.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter website web-app">
                            <a className="portfolio-link" href="#portfolioModal17" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-17.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter ecom website">
                            <a className="portfolio-link" href="#portfolioModal7" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-7.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter lp website">
                            <a className="portfolio-link" href="#portfolioModal8" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-8.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                        <div className="col-sm-4 portfolio-item filter lp website">
                            <a className="portfolio-link" href="#portfolioModal9" data-toggle="modal">
                                <div className="my-custom-scrollbar my-custom-scrollbar-primary">
                                    <img className="img-fluid" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-9.webp" loading="lazy" />
                                </div>
                            </a>
                        </div>
                    </div>
                </section>

                <section className="d-flex flex-column" id="skills">
                    <div className="p-lg-3 skill-cover white-cover">
                        <div className="my-row row">
                            <div className="p-lg-5 px-5 py-4 col-md-6 col-sm-12">
                                <h3 className="text-center">Compétences en dév.</h3>
                                <div className="skill-mf">
                                    <span>Web Design (HTML - CSS - Sass)</span>
                                    <span className="pull-right">85%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '85%' }} aria-valuenow="85" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>PHP</span> <span className="pull-right">80%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '80%' }} aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>Symfony</span> <span className="pull-right">75%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '75%' }} aria-valuenow="70" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>JAVA - J2EE</span> <span className="pull-right">70%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '70%' }} aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>Wordpress - Woocommerce</span>
                                    <span className="pull-right">75%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '75%' }} aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>Bootstrap</span> <span className="pull-right">80%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '80%' }} aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>SQL - MySQL</span> <span className="pull-right">80%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '80%' }} aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>JAVASCRIPT</span> <span className="pull-right">70%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '70%' }} aria-valuenow="70" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>Drupal</span> <span className="pull-right">65%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '65%' }} aria-valuenow="70" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>Vue JS</span> <span className="pull-right">60%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '60%' }} aria-valuenow="70" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-lg-5 px-5 py-4 col-md-6 col-sm-12">
                                <h3 className="text-center">Modélisation & Gestion de projet</h3>
                                <div className="skill-mf">
                                    <span>UML</span> <span className="pull-right">80%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '80%' }} aria-valuenow="85" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>MERISE</span> <span className="pull-right">80%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '80%' }} aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>MS PROJECT</span> <span className="pull-right">70%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '70%' }} aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>Scrum</span> <span className="pull-right">65%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '65%' }} aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                                <h3 className="text-center pt-5">Autres</h3>
                                <div className="skill-mf">
                                    <span>Photoshop</span> <span className="pull-right">80%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '80%' }} aria-valuenow="85" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>Publicité Facebook / Google</span>
                                    <span className="pull-right">70%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '70%' }} aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                    <span>Marketing Digital</span>
                                    <span className="pull-right">60%</span>
                                    <div className="progress">
                                        <div className="progress-bar" role="progressbar" style={{ width: '60%' }} aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section style={{ minHeight: '70vh' }} className="resume-section p-3 p-lg-5 d-flex flex-column">
                    <h3 className="text-center" style={{ fontSize: '45px' }}>Contactez-moi</h3>
                    <div className="row my-auto" id="contact">
                        <div className="col-md-9 mx-md-auto col-sm-12 mt-5">
                            <div className="contact-cont">
                                <div className="heading-border-light"></div>
                                <p>
                                    Si vous avez des missions freelance ou des projets à me proposez , ou si vous souhaitez me contacter pour un devis n’hésitez pas à me contacter directement, je serais heureux de vous répondre dans les plus brefs délais.
                                </p>
                            </div>
                            <div className="contact-cont2">
                                <div className="contact-mail contact-side-desc contact-box-desc">
                                    <address className="address-details-f">
                                        <Phone size={16} className="cl-atlantis fa-0x inline mr-2" />+212699020158
                                        <br />
                                        <i className="fa fa-envelope-o cl-atlantis fa-0x"> </i><a href="mailto:cm.com@yahoo.com" className="">cm.com@yahoo.com</a><br />
                                        <i className="fa fa-globe cl-atlantis fa-0x"> </i><a href="https://www.amadigiconseils.com" className="">www.amadigiconseils.com</a><br />
                                        <i className="fa fa-map-marker cl-atlantis fa-0x"> </i>Casablanca,
                                        Maroc
                                        <ul className="list-inline list-social-icons mb-0">
                                            <li className="list-inline-item">
                                                <a href="https://wa.me/+212699020158/" target="_blank">
                                                    <MessageCircle size={40} className="text-black inline p-1" />
                                                </a>
                                            </li>
                                            <li className="list-inline-item">
                                                <a href="mailto:cm.com@yahoo.com" target="_blank">
                                                    <Mail size={40} className="text-black inline p-1" />
                                                </a>
                                            </li>
                                        </ul>
                                    </address>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal12" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Site E-commerce sous prestashop</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-12.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Création d'une boutique de vente des corsets pour femmes en ligne avec double store (au Maroc et en France) avec plusieurs options de paiement(stripe, paypal ou paiment à la livraison ) le site contient aussi la partie administrateur qui permet la gestion
                                                des produits/catégories, la modification du contenu et la gestion des commandes.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> Prestashop - MySQL
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible avec tous les supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2020<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Site E-commerce<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal2" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Site Web professionnelle</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-2.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Site web professionnel représentant le cabinet d'ophtalmologie du Docteur Amine MAMI,
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> PHP - Bootstrap - HTML - CSS
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2020<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Site E-commerce<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal10" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Site d'annonce</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-10.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Site d'annonce spécialisé aux animaux. ça permet aux vendeurs de déposer leurs annonces, et aux visiteurs de voir les différentes annonces puis choisir la plus convenable pour eux.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> PHP / Symfony - Twig - Bootstrap - HTML - CSS
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2020<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Site d'annonce<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    visiter le site :
                                                    <strong><a href="https://www.animalsouk.ma">Animalsouk.ma</a></strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal15" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Site e-commerce</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-15.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Une boutique ligne pour les produits cosmétiques à la base d'aloe-vera avec la partie administrateur qui permet l'ajout et la suppression des produits, la modification du contenu et la gestion des commandes.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> Wordpress / Woocommerce
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2021<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Site E-commerce<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    visiter le site :
                                                    <strong><a href="https://www.organicvera.com">Organivera.com</a></strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal18" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Site de salle de sport</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-18.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Il s'agit d'un site web moderne et fonctionnel pour la salle de sport Punch, intégrant des fonctionnalités telles qu'une page de présentation des services, un système de paiement en ligne. Le site est optimisé pour tous les appareils et offre une expérience utilisateur fluide et intuitive, avec un design dynamique qui reflète l'énergie et la vitalité de la salle.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> Wordpress / Woocommerce
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2024<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Site E-commerce<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    visiter le site :
                                                    <strong><a href="https://punch.ma" rel="nofollow">punch.ma</a></strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal19" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Site de vente des produits cosmétiques</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-19.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                <b>Site web de vente de produits cosmétiques :</b>
                                                Création d'une plateforme e-commerce avec un design élégant, un catalogue produit détaillé, des filtres de recherche avancés, et une intégration sécurisée pour les paiements en ligne.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> Wordpress / Woocommerce
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2024<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Site E-commerce<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    visiter le site :
                                                    <strong><a href="https://chikshop.ma/" rel="nofollow">chikshop.ma/</a></strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal3" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Site E-commerce</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-3.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Création d'une boutique des parfums en ligne avec la partie administrateur qui permet l'ajout et la suppression des produits, la modification du contenu et la gestion des commandes.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> Woocommerce/Wordpress - MySQL
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2020<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Site E-commerce<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Fermé
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal13" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Site E-commerce</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-13.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Création d'une boutique des sous-vêtements féminins en ligne avec la partie administrateur qui permet l'ajout et la suppression des produits, la modification du contenu et la gestion des commandes. en multilingue (anglais et français)
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> Woocommerce/Wordpress - MySQL
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2021<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Site E-commerce<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Fermé
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal14" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Site E-learning</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-14.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Création d'un site d'E-learning. qui offre des formations payantes et qui délivre des cerficats par la suite.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> Wordpress - MySQL
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2021<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Site E-learning<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Fermé
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal4" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">LANDING PAGE</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-4.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Création d'une landing page qui attire les visiteurs à s'inscrire au service du chat.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> PHP - HTML - CSS
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2019<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Landing Page<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Fermé
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal5" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Site E-commerce</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-5.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Développement d'une boutique en ligne avec la partie administrateur qui permet l'ajout et la suppression des produits, la modification du contenu et la gestion des commandes.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> J2EE - Spring Boot - Hibernate - MySQL
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2018<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Site E-commerce<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Fermé
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal6" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Application web pour la gestion des domiciliations</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-6.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Développement d'une application web pour la gestion des domiciliations, ça inclus : la gestion des utilisateurs, gestion des contrats, des factures et des courriers en plus de la partie statistiques.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> PHP (Symfony) - HTML - CSS - base de données MySQL
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2021<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Application web<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Fermé
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal17" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">CRM Pour un centre d'appel</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-17.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Développement d'un CRM pour un centre d'appel pour la gestion total de leur système : affectation des listes des prospects aux agents, qualification des clients appelés, gestion des primes, calcule des chiffre d'affaire pour chaque agents
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> PHP (Symfony) - HTML - CSS - Bootstrap - base de données MySQL
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2021<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Application web<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Fermé
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal7" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Site E-commerce</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-7.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>Site web e-commerce pour une animalerie en ligne.</p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> Wordpress/woocommerce
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2021<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Site E-commerce<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Fermé
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal8" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">PlayVod - Landing Page</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-8.webp" loading="lazy" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                J'ai crée cette Landing page pour un service de streaming qui pousse le visiteur à cliquer dessus et de s'inscrire au service payant.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> PHP - HTML - CSS - JS
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2019<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Landing Page<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Close
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="portfolio-modal modal fade" id="portfolioModal9" tabIndex="-1" role="dialog" aria-hidden="true">
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="close-modal" data-dismiss="modal">
                            <div className="lr">
                                <div className="rl"></div>
                            </div>
                        </div>
                        <div className="container">
                            <div className="row">
                                <div className="modal-body">
                                    <div className="title-bar">
                                        <div className="col-md-12">
                                            <h2 className="text-center">Landing Page</h2>
                                            <div className="heading-border"></div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <img className="img-fluid img-centered" src="/wp-content/themes/flatsome/myhomepage/img/portfolio/p-9.webp" alt="" />
                                        </div>
                                        <div className="col-md-6">
                                            <p>
                                                Création d'une landing page qui attire les visiteurs à s'inscrire au service de la musique.
                                            </p>
                                            <ul className="list-inline item-details">
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Technologies utilsées :</strong> PHP - HTML - CSS - JS
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Site Responsive</strong> (compatible tous supports)
                                                </li>
                                                <li>
                                                    <Check size={16} className="inline mr-2" />
                                                    <strong>Optimisation AMP</strong> (PageSpeed)
                                                </li>

                                                <li>
                                                    Date:
                                                    <strong> 2019<a href="#"></a> </strong>
                                                </li>
                                                <li>
                                                    Catégorie :
                                                    <strong> Landing Page<a href="#"></a> </strong>
                                                </li>
                                            </ul>
                                            <button className="btn btn-general btn-white" type="button" data-dismiss="modal">
                                                <X size={16} className="inline mr-1" /> Fermé
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


        </>
    );
}
