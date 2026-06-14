import emailjs from "@emailjs/browser";

export const sendDatingResultEmail = async (
  totalScore,
  percent,
  result
) => {
  const templateParams = {
    from_name: "Dating Compatibility Test",
    from_email: "kusumayekula0191@gmail.com",
    time: new Date().toLocaleString(),
    message:
      "A new Dating Compatibility Questionnaire has been submitted.",

    total_score: totalScore,
    percentage: percent,
    love_class: result.cls,
    status: result.status,
    comment: result.comment,

    current_date: new Date().toLocaleDateString(),
    current_year: new Date().getFullYear(),
  };

  try {
    const response = await emailjs.send(
      "service_qz0cp36",
      "template_qlw88mk",
      templateParams,
      "6N5MC9x7KFDEjXmkW"
    );

    console.log("EMAIL SENT SUCCESSFULLY");
    console.log(response);

    return {
      success: true,
      data: response,
    };
  } catch (error) {
    console.error("EMAIL ERROR:", error);

    return {
      success: false,
      error,
    };
  }
};