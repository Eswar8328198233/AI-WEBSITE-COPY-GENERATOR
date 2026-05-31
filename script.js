function generateCopy() {

    let businessName =
    document.getElementById("businessName").value;

    let businessType =
    document.getElementById("businessType").value;

    let services =
    document.getElementById("services").value;

    let output = `
    <div class="copy-box">

        <h2>${businessName}</h2>

        <h3>Your Trusted ${businessType} Partner</h3>

        <p>
        Welcome to ${businessName}, where quality,
        reliability and customer satisfaction come first.
        We provide professional solutions designed to
        meet your needs and exceed expectations.
        </p>

        <h3>Our Services</h3>

        <p>${services}</p>

        <h3>Why Choose Us?</h3>

        <ul>
            <li>High Quality Service</li>
            <li>Affordable Pricing</li>
            <li>Experienced Professionals</li>
            <li>Customer Satisfaction Guaranteed</li>
        </ul>

        <h3>Contact Us Today</h3>

        <p>
        Ready to experience the best service?
        Contact ${businessName} today and let us help
        you achieve your goals.
        </p>

    </div>
    `;

    document.getElementById("output").innerHTML = output;
}