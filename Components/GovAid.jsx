import React, { useState } from "react";

const GovSchemes = () => {
  const [schemes] = useState([
    {
      name: "PM Kisan Samman Nidhi",
      description: "Provides ₹6,000 per year in 3 installments to small and marginal farmers.",
      descriptionHindi: "छोटे और सीमांत किसानों को ₹6,000 प्रति वर्ष 3 किस्तों में प्रदान किए जाते हैं।",
      link: "https://pmkisan.gov.in/",
    },
    {
      name: "Kisan Credit Card (KCC)",
      description: "Offers short-term credit to farmers for agricultural needs at low interest rates.",
      descriptionHindi: "किसानों को कृषि आवश्यकताओं के लिए कम ब्याज दर पर अल्पकालिक ऋण प्रदान करता है।",
      link: "https://www.nabard.org/",
    },
    {
      name: "PM Fasal Bima Yojana",
      description: "Provides insurance coverage for crop loss due to natural calamities.",
      descriptionHindi: "प्राकृतिक आपदाओं के कारण फसल नुकसान के लिए बीमा कवरेज प्रदान करता है।",
      link: "https://pmfby.gov.in/",
    },
    {
      name: "Soil Health Card Scheme",
      description: "Helps farmers understand soil quality and nutrients for better crop yield.",
      descriptionHindi: "बेहतर फसल उत्पादन के लिए किसानों को मिट्टी की गुणवत्ता और पोषक तत्वों को समझने में मदद करता है।",
      link: "https://www.soilhealth.dac.gov.in/",
    },
    {
      name: "National Agriculture Market (eNAM)",
      description: "A national online trading platform for farmers to sell their produce at fair prices.",
      descriptionHindi: "किसानों को उचित मूल्य पर अपनी उपज बेचने के लिए एक राष्ट्रीय ऑनलाइन व्यापार मंच।",
      link: "https://www.enam.gov.in/",
    },
    {
      name: "PM Krishi Sinchayee Yojana",
      description: "Aims to enhance water efficiency and irrigation facilities in farms.",
      descriptionHindi: "खेतों में जल दक्षता और सिंचाई सुविधाओं को बढ़ाने का लक्ष्य।",
      link: "https://pmksy.gov.in/",
    },
    {
      name: "Rashtriya Krishi Vikas Yojana",
      description: "Encourages states to increase investment in agriculture and allied sectors.",
      descriptionHindi: "राज्यों को कृषि और संबंधित क्षेत्रों में निवेश बढ़ाने के लिए प्रोत्साहित करता है।",
      link: "https://rkvy.nic.in/",
    },
    {
      name: "Dairy Entrepreneurship Development Scheme",
      description: "Supports dairy farmers with financial assistance for setting up dairy units.",
      descriptionHindi: "डेयरी इकाइयों की स्थापना के लिए डेयरी किसानों को वित्तीय सहायता प्रदान करता है।",
      link: "https://dahd.nic.in/",
    },
    {
      name: "Agri Infrastructure Fund",
      description: "Provides financial support to develop agricultural infrastructure.",
      descriptionHindi: "कृषि अवसंरचना विकसित करने के लिए वित्तीय सहायता प्रदान करता है।",
      link: "https://agriinfra.dac.gov.in/",
    },
    {
      name: "Paramparagat Krishi Vikas Yojana",
      description: "Promotes organic farming through traditional methods.",
      descriptionHindi: "पारंपरिक तरीकों से जैविक खेती को बढ़ावा देता है।",
      link: "https://pgsindia-ncof.gov.in/",
    },
  ]);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>GOVERMENT SCHEMS FOR FARMERS</h2>
      <div style={styles.grid}>
        {schemes.map((scheme, index) => (
          <div key={index} style={styles.card}>
            <h3 style={styles.cardTitle}>{scheme.name}</h3>
            <p style={styles.cardText}><b></b> {scheme.description}</p>
            <p style={styles.cardText}><b></b> {scheme.descriptionHindi}</p>
            <button
              style={styles.button}
              onClick={() => window.open(scheme.link, "_blank")}
            >
              Go to Scheme
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "40px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f4f4",
  },
  heading: {
    color: "#2e7d32",
    fontSize: "28px",
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "20px",
    justifyContent: "center",
    maxWidth: "1200px",
    margin: "auto",
  },
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.15)",
    transition: "transform 0.2s",
    textAlign: "left",
  },
  cardTitle: {
    color: "#1b5e20",
    fontSize: "18px",
    marginBottom: "5px",
  },
  cardText: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "10px",
  },
  button: {
    backgroundColor: "#2e7d32",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px",
    transition: "background 0.2s",
  },
};

export default GovSchemes;
