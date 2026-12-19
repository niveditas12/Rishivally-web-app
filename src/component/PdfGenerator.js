import logoImage from '../img/logoupdated.png';

export const generateCombinedProductPDF = async (products, userInfo, diseaseInfo = null) => {
  const { jsPDF } = window.jspdf;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const colors = {
    primary: [44, 90, 160],
    secondary: [0, 128, 0],
    accent: [200, 0, 0],
    dark: [50, 50, 50],
    light: [240, 240, 240],
    gray: [100, 100, 100]
  };

  const fonts = {
    title: 18,
    heading: 14,
    subheading: 12,
    body: 10,
    small: 8
  };

  const loadImage = (url, timeout = 5000) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      const timer = setTimeout(() => {
        reject(new Error('Image load timeout'));
      }, timeout);

      img.onload = () => {
        clearTimeout(timer);
        resolve(img);
      };

      img.onerror = () => {
        clearTimeout(timer);
        reject(new Error('Failed to load image'));
      };

      img.src = url;
    });
  };

  const drawRoundedRect = (x, y, width, height, radius = 3) => {
    doc.setDrawColor(colors.dark[0], colors.dark[1], colors.dark[2]);
    doc.setLineWidth(0.5);
    doc.roundedRect(x, y, width, height, radius, radius);
  };

  const drawSection = (title, content, y, hasBackground = true) => {
    const sectionY = y;

    if (hasBackground) {
      doc.setFillColor(colors.light[0], colors.light[1], colors.light[2]);
      doc.rect(10, sectionY, 190, 12, 'F');
    }

    doc.setFontSize(fonts.heading);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.text(title, 15, sectionY + 8);

    doc.setDrawColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.line(15, sectionY + 10, 50, sectionY + 10);

    return sectionY + 15;
  };

  try {
    try {
      const logoImg = await loadImage(logoImage);
      doc.addImage(logoImg, 'PNG', 15, 15, 30, 30);
    } catch (error) {
      console.log('Using text logo fallback');
      doc.setFontSize(16);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
      doc.text('RishiValley Herbals', 15, 30);
    }

    doc.setFontSize(fonts.title);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(colors.dark[0], colors.dark[1], colors.dark[2]);
    doc.text('MEDICAL PRESCRIPTION', 105, 35, { align: 'center' });

    doc.setFontSize(fonts.small);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(colors.gray[0], colors.gray[1], colors.gray[2]);

    let currentY = 55;

    currentY = drawSection('PATIENT INFORMATION', '', currentY);

    doc.setFontSize(fonts.body);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(colors.dark[0], colors.dark[1], colors.dark[2]);

    const patientInfo = [
      { label: 'Patient Name:', value: userInfo.name, condition: userInfo.name },
      { label: 'Email:', value: userInfo.email, condition: userInfo.email },
      { label: 'Phone:', value: userInfo.phone ? `+91 ${userInfo.phone}` : '', condition: userInfo.phone },
      // { label: 'Medical Condition:', value: diseaseInfo, condition: diseaseInfo },
      { label: 'Number of Medications:', value: products.length.toString(), condition: true },
      { label: 'Consultation Date:', value: new Date().toLocaleDateString('en-IN'), condition: true }
    ];

    patientInfo.forEach((info, index) => {
      if (info.condition) {
        doc.setFont("helvetica", "bold");
        doc.text(info.label, 20, currentY + (index * 6));
        doc.setFont("helvetica", "normal");
        doc.text(info.value, 65, currentY + (index * 6));
      }
    });

    currentY += (patientInfo.filter(info => info.condition).length * 6) + 15;

    currentY = drawSection('PRESCRIBED TREATMENTS', '', currentY);

    for (let i = 0; i < products.length; i++) {
      const product = products[i];

      if (currentY > 240) {
        doc.addPage();
        currentY = 20;
      }

      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(colors.gray[0], colors.gray[1], colors.gray[2]);
      doc.setLineWidth(0.3);
      drawRoundedRect(15, currentY, 180, 35);

      let productImageLoaded = false;
      if (product.default_image) {
        try {
          const productImg = await loadImage(product.default_image);
          doc.addImage(productImg, 'JPEG', 20, currentY + 5, 20, 20);
          productImageLoaded = true;
        } catch (error) {
          console.log('Product image load failed');
        }
      }

      const textStartX = productImageLoaded ? 45 : 20;

      doc.setFontSize(fonts.small);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(colors.primary[0], colors.primary[1], colors.primary[2]);
      doc.text(`Medication ${i + 1} of ${products.length}`, textStartX, currentY + 8);

      doc.setFontSize(fonts.body);
      doc.setFont("helvetica", "bold");
      doc.setTextColor(colors.dark[0], colors.dark[1], colors.dark[2]);
      doc.text('Product:', textStartX, currentY + 15);
      doc.setFont("helvetica", "normal");

      const productName = doc.splitTextToSize(product.name, 120);
      doc.text(productName, textStartX + 15, currentY + 15);

      // // Pricing information
      // doc.setFont("helvetica", "bold");
      // doc.text('Pricing:', textStartX, currentY + 23);
      // doc.setFont("helvetica", "normal");

      // if (product.sale_price && product.sale_price < product.price) {
      //   doc.text(`Market Price: ₹${product.price}`, textStartX + 15, currentY + 23);
      //   doc.setTextColor(colors.secondary[0], colors.secondary[1], colors.secondary[2]);
      //   doc.text(`Our Price: ₹${product.sale_price}`, textStartX + 15, currentY + 28);
      //   doc.setTextColor(colors.dark[0], colors.dark[1], colors.dark[2]);
      // } else {
      //   doc.text(`Price: ₹${product.price}`, textStartX + 15, currentY + 23);
      // }

      currentY += 40;
    }

    currentY = drawSection('MEDICATION INSTRUCTIONS', '', currentY, false);

    const instructions = [
      '• Take 1-1 medicine 3 times daily (Morning, Afternoon, Evening'
    ];

    instructions.forEach((instruction, index) => {
      doc.setFontSize(fonts.body);
      doc.setFont("helvetica", "normal");
      doc.text(instruction, 20, currentY + (index * 6));
    });

    currentY += (instructions.length * 6) + 10;

    currentY = drawSection(' DISCLAIMERS', '', currentY, false);


    const disclaimers = [
      '• It is advised not to take medicines without doctor’s prescription'
    ];

    disclaimers.forEach((instruction, index) => {
      doc.setFontSize(fonts.body);
      doc.setFont("helvetica", "normal");
      doc.text(instruction, 20, currentY + (index * 6));
    });

    currentY += (disclaimers.length * 6) + 10;


    const footerY = Math.min(280, currentY + 30);
    doc.setDrawColor(colors.primary[0], colors.primary[1], colors.primary[2]);
    doc.line(15, footerY, 195, footerY);

    doc.setFontSize(fonts.small);
    doc.setTextColor(colors.gray[0], colors.gray[1], colors.gray[2]);
    doc.text('RishiValley Herbals', 105, footerY + 8, { align: 'center' });
    doc.text('For queries contact: +91 7321903555', 105, footerY + 12, { align: 'center' });

    const patientName = userInfo.name ? userInfo.name.replace(/\s+/g, '-') : 'patient';
    const fileName = `prescription-${patientName}-${products.length}-medications-${Date.now()}.pdf`;

    doc.save(fileName);

  } catch (error) {
    console.error('Error generating combined PDF:', error);
    const fallbackDoc = new jsPDF();
    fallbackDoc.text('Error generating prescription. Please try again.', 20, 20);
    fallbackDoc.save('prescription-fallback.pdf');
  }
};