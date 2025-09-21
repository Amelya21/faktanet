"use client";

import { useState } from "react";
import Head from "next/head";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  
  // Data berita untuk setiap kategori
  const newsData = {
    all: {
      title: "Berita Terkini",
      articles: [
        {
          title: "Sekolah Rakyat Berbasis Vokasi tekan pengangguran",
          time: "10 menit lalu",
          icon: "graduation-cap",
          image: "/api/placeholder/100/70",
          comments: 12,
          shares: 24
        },
        {
          title: "Kemdikbud-ESDM dorong kemandirian energi RI lewat PLTS 100 GW",
          time: "26 menit lalu",
          icon: "solar-panel",
          image: "/api/placeholder/100/70",
          comments: 8,
          shares: 15
        },
        {
          title: "Bupati Kotim pastikan persiapan Sekolah Rakyat sudah optimal",
          time: "2 jam lalu",
          icon: "school",
          image: "/api/placeholder/100/70",
          comments: 5,
          shares: 10
        }
      ]
    },
    politik: {
      title: "Berita Politik",
      articles: [
        {
          title: "KSAD pastikan rekrutmen prajurit TNI AD transparan dan tanpa biaya",
          time: "2 jam lalu",
          icon: "shield-alt",
          image: "/api/placeholder/100/70",
          comments: 23,
          shares: 45
        },
        {
          title: "TNI AD pamerkan alutsista terbaru 'Tank Harimau' di 'TNI Fair 2025'",
          time: "2 jam lalu",
          icon: "tank",
          image: "/api/placeholder/100/70",
          comments: 18,
          shares: 32
        },
        {
          title: "Prabowo tunjuk Wamen Dony Oskaria jadi Plt Menteri BUMN",
          time: "23 jam lalu",
          icon: "user-tie",
          image: "/api/placeholder/100/70",
          comments: 31,
          shares: 67
        },
        {
          title: "Presiden berangkat ke New York untuk menghadiri sidang umum PBB",
          time: "7 jam lalu",
          icon: "plane",
          image: "/api/placeholder/100/70",
          comments: 15,
          shares: 28
        }
      ]
    },
    ekonomi: {
      title: "Berita Ekonomi",
      articles: [
        {
          title: "Pertamina tak dari untung impor BBM ke swasta, berharap harga stabil",
          time: "7 jam lalu",
          icon: "gas-pump",
          image: "/api/placeholder/100/70",
          comments: 42,
          shares: 89
        },
        {
          title: "Harga sembako mulai stabil pasca kenaikan BBM",
          time: "5 jam lalu",
          icon: "shopping-cart",
          image: "/api/placeholder/100/70",
          comments: 27,
          shares: 54
        },
        {
          title: "BI pertahankan suku bunga acuan di level 6%",
          time: "3 jam lalu",
          icon: "chart-line",
          image: "/api/placeholder/100/70",
          comments: 19,
          shares: 37
        },
        {
          title: "Ekspor Indonesia tumbuh 12% di kuartal III 2025",
          time: "1 hari lalu",
          icon: "ship",
          image: "/api/placeholder/100/70",
          comments: 24,
          shares: 48
        }
      ]
    },
    olahraga: {
      title: "Berita Olahraga",
      articles: [
        {
          title: "Indra Sjafri sebut anak muda Indonesia harus aktif olahraga",
          time: "20 menit lalu",
          icon: "running",
          image: "/api/placeholder/100/70",
          comments: 7,
          shares: 14
        },
        {
          title: "Piala AFF U-19: Indonesia siap hadapi Thailand",
          time: "1 jam lalu",
          icon: "trophy",
          image: "/api/placeholder/100/70",
          comments: 33,
          shares: 72
        },
        {
          title: "Liga Inggris: MU kalah lagi dari rival sekota",
          time: "3 jam lalu",
          icon: "futbol",
          image: "/api/placeholder/100/70",
          comments: 128,
          shares: 256
        },
        {
          title: "Atlet panahan Indonesia raih medali emas di kejuaraan Asia",
          time: "5 jam lalu",
          icon: "bullseye",
          image: "/api/placeholder/100/70",
          comments: 21,
          shares: 43
        }
      ]
    },
    hiburan: {
      title: "Berita Hiburan",
      articles: [
        {
          title: "Film horor Indonesia dipasarkan di Asian Contents dan Film Market",
          time: "29 menit lalu",
          icon: "film",
          image: "/api/placeholder/100/70",
          comments: 15,
          shares: 29
        },
        {
          title: "Konser tahunan Djakarta Warehouse Project kembali digelar Desember",
          time: "2 jam lalu",
          icon: "music",
          image: "/api/placeholder/100/70",
          comments: 47,
          shares: 93
        },
        {
          title: "Artis senior Tutie Kirana meninggal dunia di usia 78 tahun",
          time: "4 jam lalu",
          icon: "star",
          image: "/api/placeholder/100/70",
          comments: 68,
          shares: 124
        },
        {
          title: "Serial terbaru Netflix 'The Shadow' tayang pekan depan",
          time: "6 jam lalu",
          icon: "tv",
          image: "/api/placeholder/100/70",
          comments: 36,
          shares: 71
        }
      ]
    },
    teknologi: {
      title: "Berita Teknologi",
      articles: [
        {
          title: "Startup lokal raih pendanaan seri B senilai 20 juta dolar",
          time: "45 menit lalu",
          icon: "laptop-code",
          image: "/api/placeholder/100/70",
          comments: 22,
          shares: 41
        },
        {
          title: "Kominfo blokir 523 situs judi online sepanjang 2025",
          time: "2 jam lalu",
          icon: "ban",
          image: "/api/placeholder/100/70",
          comments: 18,
          shares: 33
        },
        {
          title: "Teknologi 5G sudah menjangkau 65% wilayah Indonesia",
          time: "4 jam lalu",
          icon: "wifi",
          image: "/api/placeholder/100/70",
          comments: 29,
          shares: 57
        },
        {
          title: "Rilis smartphone flagship dengan kamera 200MP",
          time: "6 jam lalu",
          icon: "mobile-alt",
          image: "/api/placeholder/100/70",
          comments: 51,
          shares: 102
        }
      ]
    }
  };

  const currentNews = newsData[activeCategory] || newsData.all;

  return (
    <div className="container">
      <Head>
        <title>Fakta.Net - Portal Berita Terkini</title>
        <meta name="description" content="Portal berita terkini dengan informasi terupdate" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className="header">
        <div className="flex items-center">
          <h1 className="logo">
            <i className="fas fa-newspaper"></i> FAKTA<span>.NET</span>
          </h1>
          <div className="search-bar">
            <input type="text" placeholder="Cari berita..." />
            <button><i className="fas fa-search"></i></button>
          </div>
        </div>
        
        <nav className="nav">
          <ul>
            <li>
              <button 
                className={activeCategory === "all" ? "active" : ""}
                onClick={() => setActiveCategory("all")}
              >
                <i className="fas fa-home"></i> BERANDA
              </button>
            </li>
            <li>
              <button 
                className={activeCategory === "politik" ? "active" : ""}
                onClick={() => setActiveCategory("politik")}
              >
                <i className="fas fa-landmark"></i> POLITIK
              </button>
            </li>
            <li>
              <button 
                className={activeCategory === "ekonomi" ? "active" : ""}
                onClick={() => setActiveCategory("ekonomi")}
              >
                <i className="fas fa-chart-line"></i> EKONOMI
              </button>
            </li>
            <li>
              <button 
                className={activeCategory === "olahraga" ? "active" : ""}
                onClick={() => setActiveCategory("olahraga")}
              >
                <i className="fas fa-running"></i> OLAHRAGA
              </button>
            </li>
            <li>
              <button 
                className={activeCategory === "hiburan" ? "active" : ""}
                onClick={() => setActiveCategory("hiburan")}
              >
                <i className="fas fa-film"></i> HIBURAN
              </button>
            </li>
            <li>
              <button 
                className={activeCategory === "teknologi" ? "active" : ""}
                onClick={() => setActiveCategory("teknologi")}
              >
                <i className="fas fa-microchip"></i> TEKNOLOGI
              </button>
            </li>
          </ul>
        </nav>
      </header>

      <main className="main">
        {/* Breaking News Section */}
        <section className="breakingNews">
          <div className="breakingNewsLabel">BREAKING NEWS</div>
          <div className="breakingNewsTicker">
            <div className="breakingNewsTickerContent">
              <span><i className="fas fa-bullhorn"></i> PROGRAM UNGGULAN PRABOWO</span> • 
              <span><i className="fas fa-globe-asia"></i> PALESTINA</span> • 
              <span><i className="fas fa-shield-alt"></i> KONFLIK RUSIA - UKRAINA</span> • 
              <span><i className="fas fa-car"></i> ARUS MUDIK</span> • 
              <span><i className="fas fa-trophy"></i> PIALA AFF U-19</span> • 
              <span><i className="fas fa-futbol"></i> LIGA INGGRIS</span> • 
              <span><i className="fas fa-fire"></i> KEBAKARAN LOS ANGELES</span>
            </div>
          </div>
        </section>

        <div className="contentWrapper">
          {/* Left Column */}
          <div className="leftColumn">
            <section className="section">
              <h2 className="sectionTitle">
                <i className="fas fa-star"></i> {currentNews.title}
              </h2>
              {currentNews.articles.map((article, index) => (
                <div className="article" key={index}>
                  <img src={article.image} alt={article.title} className="articleImage" />
                  <div className="articleContent">
                    <h3 className="articleTitle">
                      <i className={`fas fa-${article.icon}`}></i> {article.title}
                    </h3>
                    <div className="articleMeta">
                      <span><i className="fas fa-clock"></i> {article.time}</span>
                      <span><i className="fas fa-comment"></i> {article.comments}</span>
                      <span><i className="fas fa-share"></i> {article.shares}</span>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            <section className="section">
              <h2 className="sectionTitle">
                <i className="fas fa-bolt"></i> Terkini
              </h2>
              <div className="article">
                <img src="/api/placeholder/100/70" alt="Article" className="articleImage" />
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-clipboard-list"></i> Hasil rekrutmen petugas damkar DKI Jakarta diumumkan pekan depan
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 6 menit lalu</span>
                    <span><i className="fas fa-comment"></i> 8</span>
                    <span><i className="fas fa-share"></i> 15</span>
                  </div>
                </div>
              </div>
              <div className="article">
                <img src="/api/placeholder/100/70" alt="Article" className="articleImage" />
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-trash"></i> Menteri LH ajak semua pihak kurangi beban TPA
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 7 menit lalu</span>
                    <span><i className="fas fa-comment"></i> 5</span>
                    <span><i className="fas fa-share"></i> 12</span>
                  </div>
                </div>
              </div>
              <div className="article">
                <img src="/api/placeholder/100/70" alt="Article" className="articleImage" />
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-road"></i> Pramono perpanjang uji coba gerbang Tol Fatmawati 2 sampai Oktober
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 15 menit lalu</span>
                    <span><i className="fas fa-comment"></i> 10</span>
                    <span><i className="fas fa-share"></i> 18</span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Center Column */}
          <div className="centerColumn">
            <section className="featuredSection">
              <div className="featuredBanner">
                <h2><i className="fas fa-medal"></i> UTMAS XIX</h2>
                <h3>KAJIAN OLAHRAGA MAHASISWA NASIONAL JAWA BARAT 2025</h3>
                <p>BERGERAK BERPRESTASI BERDAMBAK</p>
              </div>
              
              <div className="article">
                <img src="/api/placeholder/100/70" alt="Article" className="articleImage" />
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-university"></i> Mendikbud harap Pemnas XIX 2025 mampu ciptakan kompetisi sehat
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 7 menit lalu</span>
                    <span><i className="fas fa-comment"></i> 14</span>
                    <span><i className="fas fa-share"></i> 27</span>
                  </div>
                </div>
              </div>
              <div className="article">
                <img src="/api/placeholder/100/70" alt="Article" className="articleImage" />
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-hard-hat"></i> Menteri PU dorong lulusan Putech punya semangat juang bangun Indonesia
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 18 menit lalu</span>
                    <span><i className="fas fa-comment"></i> 9</span>
                    <span><i className="fas fa-share"></i> 16</span>
                  </div>
                </div>
              </div>
              <div className="article">
                <img src="/api/placeholder/100/70" alt="Article" className="articleImage" />
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-plane-departure"></i> Prabowo tiba di Osaka untuk kunjungi Paviliun Indonesia
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 22 menit lalu</span>
                    <span><i className="fas fa-comment"></i> 21</span>
                    <span><i className="fas fa-share"></i> 43</span>
                  </div>
                </div>
              </div>
            </section>

            <div className="highlight">
              <h3><i className="fas fa-road"></i> En Fatmawati-TB Simatupang</h3>
              <p>Emprot kabut untuk tekan polusi raya - uji coba hingga Oktober 2025</p>
            </div>
            
            <div className="advertisement">
              <p>IKLAN</p>
              <div className="adPlaceholder">
                <i className="fas fa-ad" style={{fontSize: '2rem'}}></i>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="rightColumn">
            <section className="section">
              <h2 className="sectionTitle">
                <i className="fas fa-fire"></i> Terpopuler
              </h2>
              <div className="article">
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-building"></i> Presiden berangkat ke New York untuk menghadiri sidang umum PBB
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 7 jam lalu</span>
                    <span><i className="fas fa-eye"></i> 2.4K</span>
                  </div>
                </div>
              </div>
              <div className="article">
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-gas-pump"></i> Pertamina tak dari untung impor BBM ke swasta, berharap harga stabil
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 7 jam lalu</span>
                    <span><i className="fas fa-eye"></i> 3.1K</span>
                  </div>
                </div>
              </div>
              <div className="article">
                <div className="articleContent">
                <h3 className="articleTitle">
                    <i className="fas fa-briefcase"></i> Mensesneg: Pejabat jangan salah gunakan sirine, hormati
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 1 hari lalu</span>
                    <span><i className="fas fa-eye"></i> 1.8K</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="section">
              <h2 className="sectionTitle">
                <i className="fas fa-shield-alt"></i> Anti Hoax
              </h2>
              <div className="article">
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-times-circle"></i> Hoaks: Prabowo copot Menteri Keuangan Purbaya
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> Kemarin 21:52</span>
                    <span><i className="fas fa-eye"></i> 945</span>
                  </div>
                </div>
              </div>
              <div className="article">
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-check-circle"></i> Cek fakta, video Anies Baswedan jadi menteri di Kabinet Merah Putih
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> Kemarin 21:51</span>
                    <span><i className="fas fa-eye"></i> 1.2K</span>
                  </div>
                </div>
              </div>
              <div className="article">
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-times-circle"></i> Hoaks: Artikel Ekonomi Indonesia lampaui Amerika jika Jokowi jadi presiden 2029
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> Kemarin 21:50</span>
                    <span><i className="fas fa-eye"></i> 876</span>
                  </div>
                </div>
              </div>
            </section>

            <div className="advertisement">
              <p>IKLAN</p>
              <div className="adPlaceholder">
                <i className="fas fa-ad" style={{fontSize: '2rem'}}></i>
              </div>
            </div>

            <section className="section">
              <h2 className="sectionTitle">
                <i className="fas fa-calendar"></i> Jadwal TV
              </h2>
              <div className="article">
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-tv"></i> Berita Pagi - TV Nasional
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 06:00 WIB</span>
                  </div>
                </div>
              </div>
              <div className="article">
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-tv"></i> Talkshow Politik - News Channel
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 20:00 WIB</span>
                  </div>
                </div>
              </div>
              <div className="article">
                <div className="articleContent">
                  <h3 className="articleTitle">
                    <i className="fas fa-tv"></i> Laga Liga Inggris - Sports Channel
                  </h3>
                  <div className="articleMeta">
                    <span><i className="fas fa-clock"></i> 22:30 WIB</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="footerContent">
          <div className="footerSection">
            <h3>Tentang Fakta.Net</h3>
            <ul>
              <li><a href="#">Profil Perusahaan</a></li>
              <li><a href="#">Redaksi</a></li>
              <li><a href="#">Pedoman Media Siber</a></li>
              <li><a href="#">Karir</a></li>
              <li><a href="#">Iklan</a></li>
            </ul>
          </div>
          
          <div className="footerSection">
            <h3>Layanan</h3>
            <ul>
              <li><a href="#">Fakta.Net News</a></li>
              <li><a href="#">Fakta.Net TV</a></li>
              <li><a href="#">Fakta.Net Radio</a></li>
              <li><a href="#">Fakta.Net Magazine</a></li>
              <li><a href="#">Fakta.Net Events</a></li>
            </ul>
          </div>
          
          <div className="footerSection">
            <h3>Bantuan</h3>
            <ul>
              <li><a href="#">Pusat Bantuan</a></li>
              <li><a href="#">Syarat & Ketentuan</a></li>
              <li><a href="#">Kebijakan Privasi</a></li>
              <li><a href="#">Hubungi Kami</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>
          
          <div className="footerSection">
            <h3>Follow Kami</h3>
            <p>Dapatkan update berita terbaru dari media sosial kami:</p>
            <div className="socialIcons">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
              <a href="#"><i className="fab fa-linkedin-in"></i></a>
            </div>
            
            <div style={{marginTop: '1rem'}}>
              <h3>Download Aplikasi</h3>
              <div style={{display: 'flex', gap: '0.5rem', marginTop: '0.5rem'}}>
                <a href="#" style={{
                  display: 'inline-block', 
                  background: '#fff', 
                  color: '#000', 
                  padding: '0.5rem', 
                  borderRadius: '4px',
                  fontWeight: 'bold',
                  fontSize: '0.8rem'
                }}>
                  <i className="fab fa-google-play"></i> Play Store
                </a>
                <a href="#" style={{
                  display: 'inline-block', 
                  background: '#fff', 
                  color: '#000', 
                  padding: '0.5rem', 
                  borderRadius: '4px',
                  fontWeight: 'bold',
                  fontSize: '0.8rem'
                }}>
                  <i className="fab fa-apple"></i> App Store
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footerBottom">
          <p>&copy; 2025 Fakta.Net - Portal Berita Terkini. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}