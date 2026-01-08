import './globals.css'

export const metadata = {
    title: 'Développeur web freelance à Casablanca Maroc - amadigiconseils.com',
    description: 'Développeur web freelance Maroc, créateur de site internet, consultant et formateur à Casablanca Maroc. Développement web, création ou refonte de site internet, etc.',
    authors: [{ name: 'Abdenour TEGGOUR' }],
    icons: {
        icon: '/wp-content/themes/flatsome/myhomepage/img/favicon.ico',
    },
}

export const viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1, // Optional but often good for cloning existing viewport
    themeColor: '#ffffff', // Optional
}


export default function RootLayout({ children }) {
    return (
        <html lang="fr">
            <head>
                {/* Global site tag (gtag.js) - Google Ads: 695025899 */}
                <script async src="https://www.googletagmanager.com/gtag/js?id=AW-695025899"></script>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag() { dataLayer.push(arguments); }
              gtag('js', new Date());
              gtag('config', 'AW-695025899');
              gtag('event', 'conversion', { 'send_to': 'AW-695025899/ksU5CLnUsOgBEOuBtcsC' });
            `,
                    }}
                />
                {/* Global site tag (gtag.js) - Google Analytics */}
                <script async src="https://www.googletagmanager.com/gtag/js?id=UA-165427516-1"></script>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag() { dataLayer.push(arguments); }
              gtag("js", new Date());
              gtag("config", "UA-165427516-1");
            `,
                    }}
                />
                <meta property="og:image" content="https://hicham.tech/wp-content/themes/flatsome/myhomepage/img/hicham.tech.jpg" />

                {/* Global stylesheets */}
                {/* We link these here because importing them in JS might require loaders for fonts in plain CSS files if not configured, 
            but standard <link> is safe for a quick clone. 
            Note: Path must have leading slash for Next.js public folder resolution if strict, 
            but relative often works if base is root. We'll use leading slash to be safe.
        */}
                <link href="/wp-content/themes/flatsome/myhomepage/css/bootstrap/bootstrap.min.css" rel="stylesheet" />
                <link href="https://fonts.googleapis.com/css?family=Saira+Extra+Condensed:100,200,300,400,500,600,700,800,900" rel="stylesheet" />
                <link href="https://fonts.googleapis.com/css?family=Open+Sans:300,300i,400,400i,600,600i,700,700i,800,800i" rel="stylesheet" />

                <link href="/wp-content/themes/flatsome/myhomepage/css/devicons/css/devicons.min.css" rel="stylesheet" />
                <link href="/wp-content/themes/flatsome/myhomepage/css/simple-line-icons/css/simple-line-icons.css" rel="stylesheet" />
                <link href="/wp-content/themes/flatsome/myhomepage/css/style.css" rel="stylesheet" />
            </head>
            <body id="page-top">
                {children}

                {/* Global javascript */}
                {/* Using standard script tags at the end to match original loading behavior. 
            Next.js <Script> is better, but this guarantees order execution for jQuery plugins without hydration issues. 
        */}
                <script src="/wp-content/themes/flatsome/myhomepage/js/jquery/jquery.min.js"></script>
                <script src="/wp-content/themes/flatsome/myhomepage/js/bootstrap/bootstrap.bundle.min.js"></script>
                <script src="/wp-content/themes/flatsome/myhomepage/js/jquery-easing/jquery.easing.min.js"></script>
                <script src="/wp-content/themes/flatsome/myhomepage/js/counter/jquery.waypoints.min.js"></script>
                <script src="/wp-content/themes/flatsome/myhomepage/js/counter/jquery.counterup.min.js"></script>
                <script src="/wp-content/themes/flatsome/myhomepage/js/custom.js"></script>

                {/* Inline scripts from original */}
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
              $(document).ready(function() {
                  $(".filter-b").click(function() {
                      var value = $(this).attr("data-filter");
                      if (value == "all") {
                          $(".filter").show("1000");
                      } else {
                          $(".filter").not("." + value).hide("3000");
                          $(".filter").filter("." + value).show("3000");
                      }
                  });
                  if ($(".filter-b").removeClass("active")) {
                      $(this).removeClass("active");
                  }
                  $(this).addClass("active");
              });
              // SKILLS
              $(function() {
                  $(".counter").counterUp({
                      delay: 10,
                      time: 2000,
                  });
              });
              
              var TxtType = function(el, toRotate, period) {
                  this.toRotate = toRotate;
                  this.el = el;
                  this.loopNum = 0;
                  this.period = parseInt(period, 10) || 2000;
                  this.txt = "";
                  this.tick();
                  this.isDeleting = false;
              };
              TxtType.prototype.tick = function() {
                  var i = this.loopNum % this.toRotate.length;
                  var fullTxt = this.toRotate[i];
                  if (this.isDeleting) {
                      this.txt = fullTxt.substring(0, this.txt.length - 1);
                  } else {
                      this.txt = fullTxt.substring(0, this.txt.length + 1);
                  }
                  this.el.innerHTML = '<span class="wrap">' + this.txt + "</span>";
                  var that = this;
                  var delta = 200 - Math.random() * 100;
                  if (this.isDeleting) {
                      delta /= 2;
                  }
                  if (!this.isDeleting && this.txt === fullTxt) {
                      delta = this.period;
                      this.isDeleting = true;
                  } else if (this.isDeleting && this.txt === "") {
                      this.isDeleting = false;
                      this.loopNum++;
                      delta = 500;
                  }
                  setTimeout(function() {
                      that.tick();
                  }, delta);
              };

              $(".loader-wrapper").fadeOut("slow");
            `
                    }}
                />

                {/* Inline CSS from original */}

            </body>
        </html>
    )
}
