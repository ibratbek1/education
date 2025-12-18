import React, { useState, useEffect } from 'react';

const OquvMarkaziVebSaiti = () => {
  // Dark mode holatini saqlash
  const [darkMode, setDarkMode] = useState(false);
  // Joriy bo'limni kuzatish
  const [activeSection, setActiveSection] = useState('bosh-sahifa');
  
  // Komponent yuklanganda dark mode holatini localStorage dan olish
  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode !== null) {
      setDarkMode(savedMode === 'true');
    }
  }, []);
  
  // Dark mode o'zgartirilganda localStorage ga saqlash
  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);
  
  // Fanlar ro'yxati
  const fanlar = [
    { id: 1, nomi: "Matematika", tavsif: "Algebra, Geometriya, Hisoblash", daraja: "Boshlang'ich va Yuqori", narx: "300 000 so'm" },
    { id: 2, nomi: "Fizika", tavsif: "Mexanika, Elektrodinamika, Kvant fizikasi", daraja: "9-11 sinf", narx: "350 000 so'm" },
    { id: 3, nomi: "Kimyo", tavsif: "Umumiy kimyo, Organik kimyo, Analitik kimyo", daraja: "Barcha darajalar", narx: "320 000 so'm" },
    { id: 4, nomi: "Biologiya", tavsif: "Anatomiya, Genetika, Ekologiya", daraja: "9-11 sinf", narx: "300 000 so'm" },
    { id: 5, nomi: "Ingliz tili", tavsif: "Grammatika, Nutq, IELTS tayyorgarlik", daraja: "Barcha darajalar", narx: "400 000 so'm" },
    { id: 6, nomi: "Dasturlash", tavsif: "Python, JavaScript, React, Algoritmlar", daraja: "Boshlang'ich va Tajribali", narx: "450 000 so'm" },
    { id: 7, nomi: "Rus tili", tavsif: "Grammatika, Nutq, TORFL tayyorgarlik", daraja: "Barcha darajalar", narx: "350 000 so'm" },
    { id: 8, nomi: "Tarix", tavsif: "Umumiy tarix, O'zbekiston tarixi, Jahon tarixi", daraja: "9-11 sinf", narx: "280 000 so'm" },
    { id: 9, nomi: "Geografiya", tavsif: "Fizik geografiya, Iqtisodiy geografiya", daraja: "9-11 sinf", narx: "280 000 so'm" },
  ];
  
  // O'qituvchilar ro'yxati
  const oqituvchilar = [
    { id: 1, ism: "Aziz Karimov", fan: "Matematika", tajriba: "12 yil", daraja: "PhD" },
    { id: 2, ism: "Dilnoza Yusupova", fan: "Ingliz tili", tajriba: "8 yil", daraja: "IELTS 8.5" },
    { id: 3, ism: "Sherzod Qodirov", fan: "Dasturlash", tajriba: "10 yil", daraja: "Senior Developer" },
    { id: 4, ism: "Madina Xolmirzayeva", fan: "Fizika", tajriba: "9 yil", daraja: "Magistr" },
    { id: 5, ism: "Bekzod Ismoilov", fan: "Kimyo", tajriba: "11 yil", daraja: "PhD" },
    { id: 6, ism: "Nargiza Abdullayeva", fan: "Biologiya", tajriba: "7 yil", daraja: "Magistr" },
  ];
  
  // Sahifa fon rangi
  const fonRangi = darkMode 
    ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)' 
    : 'linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 50%, #f8fafc 100%)';
  
  // Asosiy stil parametrlari
  const style = {
    boshSahifa: {
      backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
      color: darkMode ? '#f1f5f9' : '#1e293b',
      minHeight: '100vh',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundImage: fonRangi,
      transition: 'all 0.3s ease'
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 20px'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 0',
      borderBottom: darkMode ? '1px solid #334155' : '1px solid #cbd5e1'
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      fontSize: '24px',
      fontWeight: 'bold',
      color: darkMode ? '#60a5fa' : '#2563eb'
    },
    nav: {
      display: 'flex',
      gap: '25px'
    },
    navLink: {
      cursor: 'pointer',
      padding: '8px 15px',
      borderRadius: '5px',
      fontWeight: '500',
      transition: 'all 0.2s',
      backgroundColor: 'transparent',
      color: darkMode ? '#cbd5e1' : '#475569'
    },
    activeNavLink: {
      backgroundColor: darkMode ? '#3b82f6' : '#2563eb',
      color: 'white'
    },
    toggleButton: {
      padding: '8px 15px',
      borderRadius: '20px',
      border: 'none',
      backgroundColor: darkMode ? '#3b82f6' : '#2563eb',
      color: 'white',
      cursor: 'pointer',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    mainSection: {
      padding: '40px 0'
    },
    sectionTitle: {
      fontSize: '32px',
      marginBottom: '30px',
      color: darkMode ? '#f1f5f9' : '#1e293b',
      textAlign: 'center',
      position: 'relative',
      paddingBottom: '15px'
    },
    sectionTitleLine: {
      width: '100px',
      height: '4px',
      backgroundColor: darkMode ? '#3b82f6' : '#2563eb',
      margin: '10px auto 30px',
      borderRadius: '2px'
    },
    heroSection: {
      textAlign: 'center',
      padding: '60px 20px',
      borderRadius: '15px',
      marginBottom: '50px',
      backgroundColor: darkMode ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.8)',
      boxShadow: darkMode ? '0 10px 25px rgba(0, 0, 0, 0.3)' : '0 10px 25px rgba(0, 0, 0, 0.1)',
      backdropFilter: 'blur(10px)'
    },
    heroTitle: {
      fontSize: '48px',
      marginBottom: '20px',
      color: darkMode ? '#60a5fa' : '#2563eb'
    },
    heroText: {
      fontSize: '20px',
      maxWidth: '800px',
      margin: '0 auto 30px',
      lineHeight: '1.6',
      color: darkMode ? '#cbd5e1' : '#475569'
    },
    ctaButton: {
      padding: '15px 30px',
      fontSize: '18px',
      backgroundColor: darkMode ? '#3b82f6' : '#2563eb',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.3s',
      boxShadow: '0 5px 15px rgba(37, 99, 235, 0.4)'
    },
    fanlarGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '25px',
      marginBottom: '50px'
    },
    fanKarta: {
      backgroundColor: darkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.9)',
      borderRadius: '15px',
      padding: '25px',
      boxShadow: darkMode ? '0 8px 20px rgba(0, 0, 0, 0.2)' : '0 8px 20px rgba(0, 0, 0, 0.08)',
      transition: 'transform 0.3s, box-shadow 0.3s',
      borderLeft: `5px solid ${darkMode ? '#3b82f6' : '#2563eb'}`
    },
    fanNomi: {
      fontSize: '22px',
      fontWeight: 'bold',
      marginBottom: '10px',
      color: darkMode ? '#60a5fa' : '#2563eb'
    },
    oqituvchilarGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
      gap: '25px',
      marginBottom: '50px'
    },
    oqituvchiKarta: {
      backgroundColor: darkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.9)',
      borderRadius: '15px',
      padding: '20px',
      textAlign: 'center',
      boxShadow: darkMode ? '0 8px 20px rgba(0, 0, 0, 0.2)' : '0 8px 20px rgba(0, 0, 0, 0.08)',
      transition: 'transform 0.3s'
    },
    oqituvchiIsm: {
      fontSize: '20px',
      fontWeight: 'bold',
      margin: '15px 0 5px',
      color: darkMode ? '#f1f5f9' : '#1e293b'
    },
    haqimizdaSection: {
      backgroundColor: darkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.9)',
      borderRadius: '15px',
      padding: '40px',
      marginBottom: '50px',
      boxShadow: darkMode ? '0 8px 20px rgba(0, 0, 0, 0.2)' : '0 8px 20px rgba(0, 0, 0, 0.08)',
      lineHeight: '1.8'
    },
    aloqaForm: {
      backgroundColor: darkMode ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.9)',
      borderRadius: '15px',
      padding: '40px',
      maxWidth: '600px',
      margin: '0 auto',
      boxShadow: darkMode ? '0 8px 20px rgba(0, 0, 0, 0.2)' : '0 8px 20px rgba(0, 0, 0, 0.08)'
    },
    formGroup: {
      marginBottom: '20px'
    },
    formLabel: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: '500',
      color: darkMode ? '#cbd5e1' : '#475569'
    },
    formInput: {
      width: '100%',
      padding: '12px 15px',
      borderRadius: '8px',
      border: darkMode ? '1px solid #475569' : '1px solid #cbd5e1',
      backgroundColor: darkMode ? '#1e293b' : '#f8fafc',
      color: darkMode ? '#f1f5f9' : '#1e293b',
      fontSize: '16px'
    },
    footer: {
      textAlign: 'center',
      padding: '30px 0',
      borderTop: darkMode ? '1px solid #334155' : '1px solid #cbd5e1',
      marginTop: '50px',
      color: darkMode ? '#94a3b8' : '#64748b'
    }
  };
  
  // Sahifa bo'limini o'zgartirish
  const changeSection = (section) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  // Dark/Light mode o'zgartirish
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  
  // Kirish formasini yuborish
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Arizangiz qabul qilindi! Tez orada siz bilan bog\'lanamiz.');
    e.target.reset();
  };
  
  // Sahifa kontenti
  const renderSection = () => {
    switch(activeSection) {
      case 'bosh-sahifa':
        return (
          <>
            {/* Hero qismi */}
            <div style={style.heroSection}>
              <h1 style={style.heroTitle}>Ilm Markazi O'quv Markazi</h1>
              <p style={style.heroText}>
                Bizning o'quv markazimizda siz barcha fanlar bo'yicha malakali o'qituvchilardan sifatli ta'lim olishingiz mumkin. 
                Matematikadan tortib dasturlashgacha, har bir fan uchun maxsus o'quv dasturlari.
              </p>
              <button 
                style={style.ctaButton}
                onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
                onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                onClick={() => changeSection('kurslar')}
              >
                Kurslarga yozilish
              </button>
            </div>
            
            {/* Fanlar bo'limi */}
            <div>
              <h2 style={style.sectionTitle}>Bizning Fanlarimiz</h2>
              <div style={style.sectionTitleLine}></div>
              <div style={style.fanlarGrid}>
                {fanlar.slice(0, 6).map(fan => (
                  <div 
                    key={fan.id} 
                    style={style.fanKarta}
                    onMouseOver={(e) => e.target.style.transform = 'translateY(-10px)'}
                    onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    <h3 style={style.fanNomi}>{fan.nomi}</h3>
                    <p style={{marginBottom: '10px', color: darkMode ? '#cbd5e1' : '#475569'}}>{fan.tavsif}</p>
                    <p style={{marginBottom: '5px', color: darkMode ? '#94a3b8' : '#64748b'}}>Daraja: {fan.daraja}</p>
                    <p style={{fontWeight: 'bold', color: darkMode ? '#60a5fa' : '#2563eb'}}>Narxi: {fan.narx}</p>
                  </div>
                ))}
              </div>
              
              <div style={{textAlign: 'center', marginTop: '20px'}}>
                <button 
                  style={{
                    ...style.ctaButton,
                    padding: '12px 25px',
                    fontSize: '16px'
                  }}
                  onClick={() => changeSection('fanlar')}
                >
                  Barcha Fanlarni Ko'rish
                </button>
              </div>
            </div>
            
            {/* O'qituvchilar bo'limi */}
            <div style={{marginTop: '60px'}}>
              <h2 style={style.sectionTitle}>Bizning O'qituvchilar</h2>
              <div style={style.sectionTitleLine}></div>
              <div style={style.oqituvchilarGrid}>
                {oqituvchilar.map(oqituvchi => (
                  <div 
                    key={oqituvchi.id} 
                    style={style.oqituvchiKarta}
                    onMouseOver={(e) => e.target.style.transform = 'translateY(-10px)'}
                    onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                  >
                    <div style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      backgroundColor: darkMode ? '#3b82f6' : '#2563eb',
                      margin: '0 auto',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '28px',
                      fontWeight: 'bold'
                    }}>
                      {oqituvchi.ism.charAt(0)}
                    </div>
                    <h3 style={style.oqituvchiIsm}>{oqituvchi.ism}</h3>
                    <p style={{color: darkMode ? '#60a5fa' : '#2563eb', fontWeight: '500'}}>{oqituvchi.fan}</p>
                    <p style={{color: darkMode ? '#cbd5e1' : '#475569', marginTop: '10px'}}>{oqituvchi.tajriba} tajriba</p>
                    <p style={{color: darkMode ? '#94a3b8' : '#64748b'}}>{oqituvchi.daraja}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        );
        
      case 'fanlar':
        return (
          <>
            <h2 style={style.sectionTitle}>Barcha Fanlar</h2>
            <div style={style.sectionTitleLine}></div>
            <div style={style.fanlarGrid}>
              {fanlar.map(fan => (
                <div 
                  key={fan.id} 
                  style={style.fanKarta}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-10px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  <h3 style={style.fanNomi}>{fan.nomi}</h3>
                  <p style={{marginBottom: '10px', color: darkMode ? '#cbd5e1' : '#475569'}}>{fan.tavsif}</p>
                  <p style={{marginBottom: '5px', color: darkMode ? '#94a3b8' : '#64748b'}}>Daraja: {fan.daraja}</p>
                  <p style={{fontWeight: 'bold', color: darkMode ? '#60a5fa' : '#2563eb'}}>Narxi: {fan.narx}</p>
                  <button 
                    style={{
                      padding: '10px 20px',
                      backgroundColor: 'transparent',
                      border: `2px solid ${darkMode ? '#3b82f6' : '#2563eb'}`,
                      color: darkMode ? '#3b82f6' : '#2563eb',
                      borderRadius: '5px',
                      marginTop: '15px',
                      cursor: 'pointer',
                      fontWeight: '500',
                      transition: 'all 0.3s'
                    }}
                    onMouseOver={(e) => {
                      e.target.backgroundColor = darkMode ? '#3b82f6' : '#2563eb';
                      e.target.color = 'white';
                    }}
                    onMouseOut={(e) => {
                      e.target.backgroundColor = 'transparent';
                      e.target.color = darkMode ? '#3b82f6' : '#2563eb';
                    }}
                    onClick={() => changeSection('kirish')}
                  >
                    Kursga yozilish
                  </button>
                </div>
              ))}
            </div>
          </>
        );
        
      case 'biz-haqimizda':
        return (
          <>
            <h2 style={style.sectionTitle}>Biz Haqimizda</h2>
            <div style={style.sectionTitleLine}></div>
            <div style={style.haqimizdaSection}>
              <p style={{fontSize: '18px', marginBottom: '25px'}}>
                <strong>Ilm Markazi</strong> o'quv markazi 2015 yildan buyon ta'lim sohasida faoliyat yuritib kelmoqda. 
                Bizning asosiy maqsadimiz - yoshlarga sifatli ta'lim berish va ularning kelajakdagi muvaffaqiyatlariga yo'l ochish.
              </p>
              
              <h3 style={{color: darkMode ? '#60a5fa' : '#2563eb', marginBottom: '15px'}}>Bizning Maqsadlarimiz</h3>
              <ul style={{marginBottom: '25px', paddingLeft: '20px'}}>
                <li style={{marginBottom: '10px'}}>Har bir o'quvchiga individual yondashuv</li>
                <li style={{marginBottom: '10px'}}>Zamonaviy o'quv metodlari va texnologiyalardan foydalanish</li>
                <li style={{marginBottom: '10px'}}>O'quvchilarni oliy ta'lim muassasalariga tayyorlash</li>
                <li style={{marginBottom: '10px'}}>Xalqaro sertifikatlar olishda yordam berish</li>
                <li>Amaliy bilim va ko'nikmalarni rivojlantirish</li>
              </ul>
              
              <h3 style={{color: darkMode ? '#60a5fa' : '#2563eb', marginBottom: '15px'}}>Bizning Yutuqlarimiz</h3>
              <p style={{marginBottom: '15px'}}>
                <strong>5000+</strong> bitiruvchi, <strong>200+</strong> davlat stipendiyasi g'oliblari, 
                <strong> 150+</strong> xalqaro olimpiada g'oliblari.
              </p>
              
              <h3 style={{color: darkMode ? '#60a5fa' : '#2563eb', marginBottom: '15px'}}>Bizning Afzalliklarimiz</h3>
              <ul style={{marginBottom: '25px', paddingLeft: '20px'}}>
                <li style={{marginBottom: '10px'}}>Malakali va tajribali o'qituvchilar</li>
                <li style={{marginBottom: '10px'}}>Zamonaviy o'quv xonalari va laboratoriyalar</li>
                <li style={{marginBottom: '10px'}}>O'quv materiallari va kutubxona</li>
                <li style={{marginBottom: '10px'}}>Moslashuvchan dars jadvallari</li>
                <li>Ota-onalar bilan muntazam aloqa</li>
              </ul>
              
              <div style={{display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '30px'}}>
                <div style={{
                  flex: 1,
                  minWidth: '200px',
                  backgroundColor: darkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(37, 99, 235, 0.1)',
                  padding: '20px',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <h4 style={{color: darkMode ? '#60a5fa' : '#2563eb', marginBottom: '10px'}}>8 yil</h4>
                  <p>Tajriba</p>
                </div>
                
                <div style={{
                  flex: 1,
                  minWidth: '200px',
                  backgroundColor: darkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(37, 99, 235, 0.1)',
                  padding: '20px',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <h4 style={{color: darkMode ? '#60a5fa' : '#2563eb', marginBottom: '10px'}}>5000+</h4>
                  <p>Bitiruvchi</p>
                </div>
                
                <div style={{
                  flex: 1,
                  minWidth: '200px',
                  backgroundColor: darkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(37, 99, 235, 0.1)',
                  padding: '20px',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <h4 style={{color: darkMode ? '#60a5fa' : '#2563eb', marginBottom: '10px'}}>30+</h4>
                  <p>O'qituvchi</p>
                </div>
                
                <div style={{
                  flex: 1,
                  minWidth: '200px',
                  backgroundColor: darkMode ? 'rgba(59, 130, 246, 0.1)' : 'rgba(37, 99, 235, 0.1)',
                  padding: '20px',
                  borderRadius: '10px',
                  textAlign: 'center'
                }}>
                  <h4 style={{color: darkMode ? '#60a5fa' : '#2563eb', marginBottom: '10px'}}>9 fan</h4>
                  <p>Yo'nalishlar</p>
                </div>
              </div>
            </div>
          </>
        );
        
      case 'kirish':
        return (
          <>
            <h2 style={style.sectionTitle}>Kursga Kirish</h2>
            <div style={style.sectionTitleLine}></div>
            <div style={style.aloqaForm}>
              <p style={{textAlign: 'center', marginBottom: '30px', fontSize: '18px', color: darkMode ? '#cbd5e1' : '#475569'}}>
                Quyidagi formani to'ldiring va biz siz bilan tez orada bog'lanamiz
              </p>
              
              <form onSubmit={handleSubmit}>
                <div style={style.formGroup}>
                  <label style={style.formLabel}>Ismingiz</label>
                  <input 
                    type="text" 
                    style={style.formInput} 
                    placeholder="Ismingizni kiriting" 
                    required 
                  />
                </div>
                
                <div style={style.formGroup}>
                  <label style={style.formLabel}>Telefon raqamingiz</label>
                  <input 
                    type="tel" 
                    style={style.formInput} 
                    placeholder="+998 90 123 45 67" 
                    required 
                  />
                </div>
                
                <div style={style.formGroup}>
                  <label style={style.formLabel}>Elektron pochta</label>
                  <input 
                    type="email" 
                    style={style.formInput} 
                    placeholder="email@example.com" 
                    required 
                  />
                </div>
                
                <div style={style.formGroup}>
                  <label style={style.formLabel}>Qaysi fanga qiziqasiz?</label>
                  <select style={style.formInput} required>
                    <option value="">Fan tanlang</option>
                    {fanlar.map(fan => (
                      <option key={fan.id} value={fan.nomi}>{fan.nomi}</option>
                    ))}
                  </select>
                </div>
                
                <div style={style.formGroup}>
                  <label style={style.formLabel}>Qo'shimcha xabar</label>
                  <textarea 
                    style={{...style.formInput, height: '120px', resize: 'vertical'}} 
                    placeholder="Qo'shimcha savol yoki takliflaringiz bo'lsa..."
                  ></textarea>
                </div>
                
                <button 
                  type="submit" 
                  style={{
                    ...style.ctaButton,
                    width: '100%',
                    marginTop: '20px'
                  }}
                  onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
                  onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                  Ariza yuborish
                </button>
              </form>
            </div>
          </>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <div style={style.boshSahifa}>
      <div style={style.container}>
        {/* Sarlavha va navigatsiya */}
        <header style={style.header}>
          <div style={style.logo}>
            <div style={{
              width: '40px',
              height: '40px',
              backgroundColor: darkMode ? '#3b82f6' : '#2563eb',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '20px'
            }}>
              IM
            </div>
            <span>Ilm Markazi</span>
          </div>
          
          <nav style={style.nav}>
            <div 
              style={{
                ...style.navLink,
                ...(activeSection === 'bosh-sahifa' ? style.activeNavLink : {})
              }}
              onClick={() => changeSection('bosh-sahifa')}
              onMouseOver={(e) => {
                if (activeSection !== 'bosh-sahifa') {
                  e.target.backgroundColor = darkMode ? '#334155' : '#e2e8f0';
                }
              }}
              onMouseOut={(e) => {
                if (activeSection !== 'bosh-sahifa') {
                  e.target.backgroundColor = 'transparent';
                }
              }}
            >
              Bosh Sahifa
            </div>
            <div 
              style={{
                ...style.navLink,
                ...(activeSection === 'fanlar' ? style.activeNavLink : {})
              }}
              onClick={() => changeSection('fanlar')}
              onMouseOver={(e) => {
                if (activeSection !== 'fanlar') {
                  e.target.backgroundColor = darkMode ? '#334155' : '#e2e8f0';
                }
              }}
              onMouseOut={(e) => {
                if (activeSection !== 'fanlar') {
                  e.target.backgroundColor = 'transparent';
                }
              }}
            >
              Fanlar
            </div>
            <div 
              style={{
                ...style.navLink,
                ...(activeSection === 'biz-haqimizda' ? style.activeNavLink : {})
              }}
              onClick={() => changeSection('biz-haqimizda')}
              onMouseOver={(e) => {
                if (activeSection !== 'biz-haqimizda') {
                  e.target.backgroundColor = darkMode ? '#334155' : '#e2e8f0';
                }
              }}
              onMouseOut={(e) => {
                if (activeSection !== 'biz-haqimizda') {
                  e.target.backgroundColor = 'transparent';
                }
              }}
            >
              Biz Haqimizda
            </div>
            <div 
              style={{
                ...style.navLink,
                ...(activeSection === 'kirish' ? style.activeNavLink : {})
              }}
              onClick={() => changeSection('kirish')}
              onMouseOver={(e) => {
                if (activeSection !== 'kirish') {
                  e.target.backgroundColor = darkMode ? '#334155' : '#e2e8f0';
                }
              }}
              onMouseOut={(e) => {
                if (activeSection !== 'kirish') {
                  e.target.backgroundColor = 'transparent';
                }
              }}
            >
              Kirish
            </div>
          </nav>
          
          <button 
            style={style.toggleButton}
            onClick={toggleDarkMode}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            {darkMode ? (
              <>
                <span>☀️</span> Light Mode
              </>
            ) : (
              <>
                <span>🌙</span> Dark Mode
              </>
            )}
          </button>
        </header>
        
        {/* Asosiy kontent */}
        <main style={style.mainSection}>
          {renderSection()}
        </main>
        
        {/* Footer */}
        <footer style={style.footer}>
          <p>© 2023 Ilm Markazi O'quv Markazi. Barcha huquqlar himoyalangan.</p>
          <p style={{marginTop: '10px'}}>
            Manzil: Toshkent shahar, Yunusobod tumani, 9-mavze, 25-uy | 
            Telefon: +998 71 123 45 67 | 
            Email: info@ilmmarkazi.uz
          </p>
        </footer>
      </div>
    </div>
  );
};

export default OquvMarkaziVebSaiti;