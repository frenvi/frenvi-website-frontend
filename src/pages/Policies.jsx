import { useParams, Link } from 'react-router-dom'
import '../App.css'

const policies = {
  disclosures: {
    title: 'Disclosures',
    content: `
      <h2>Disclosures</h2>
      <p><strong>Legal Compliance:</strong> We adhere to all applicable laws, regulations, and guidelines established by the Government of India regarding the collection, use, and disclosure of personal information.</p>
      <p><strong>Data Protection Laws:</strong> Your personal information is handled in accordance with the provisions of the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011 and any subsequent amendments thereto.</p>
      <p><strong>Government Requests:</strong> We may disclose your personal information in response to lawful requests by public authorities, including to meet national security or law enforcement requirements.</p>
      <p><strong>User Consent:</strong> Your consent is obtained prior to collecting, using, or disclosing your personal information, except where permitted or required by law.</p>
      <p><strong>Data Localization:</strong> We ensure that personal data of Indian citizens is stored on servers located within the territory of India, as mandated by applicable data protection laws.</p>
      <p><strong>Data Transfer:</strong> In cases where personal data is transferred outside of India, we take appropriate measures to ensure that such transfers comply with the requirements of Indian data protection laws.</p>
      <p><strong>Transparency:</strong> We maintain transparency in our data processing activities and provide individuals with information about our data handling practices, including the purposes for which personal information is collected, used, and disclosed.</p>
      <p><strong>Data Subject Rights:</strong> We respect the rights of data subjects as outlined in Indian data protection laws, including the right to access, rectify, erase, or restrict the processing of personal information.</p>
      <p><strong>Data Breach Notification:</strong> In the event of a data breach involving personal information, we notify the affected individuals and the relevant authorities as required by law.</p>
      <p><strong>Data Protection Officer (DPO):</strong> We appoint a Data Protection Officer responsible for overseeing compliance with data protection laws and handling inquiries and complaints regarding data privacy.</p>
      <p><strong>Records Maintenance:</strong> We maintain records of data processing activities, including the purposes of processing, categories of personal information processed, and details of any third-party disclosures.</p>
      <p><strong>Periodic Audits:</strong> We conduct periodic audits of our data processing practices to ensure compliance with applicable laws and regulations.</p>
      <p><strong>Data Protection Impact Assessment (DPIA):</strong> We conduct DPIAs for high-risk data processing activities to assess and mitigate potential risks to individuals' privacy rights.</p>
      <p><strong>Third-Party Contracts:</strong> We enter into data processing agreements with third-party service providers to ensure that personal information is processed in accordance with applicable data protection laws.</p>
      <p><strong>Training and Awareness:</strong> We provide training to our employees on data protection laws and best practices for handling personal information.</p>
      <p><strong>Complaints and Redressal:</strong> We have mechanisms in place to address complaints and inquiries related to data privacy, including procedures for investigating and resolving privacy-related issues.</p>
    `
  },
  faqs: {
    title: "FAQ's",
    content: `
      <h2>FAQ's</h2>
      <h3>What is Frenvi?</h3>
      <p>Frenvi is a mobile application designed to connect users with local service providers for various tasks, such as household chores, repairs, and errands.</p>
      <h3>How does Frenvi work?</h3>
      <p>Users can post tasks they need assistance with, and verified service providers in their area can browse and accept these tasks. The app facilitates communication and payment between users and service providers.</p>
      <h3>What kind of tasks can I post on Frenvi?</h3>
      <p>You can post a wide range of tasks on Frenvi, including but not limited to cleaning, gardening, plumbing, electrician work, tutoring, pet care, and more but for start we started with food related tasks.</p>
      <h3>Are service providers on Frenvi verified?</h3>
      <p>Yes, we verify the identity and qualifications of service providers on Frenvi to ensure the safety and security of our users.</p>
      <h3>How do I pay for services on Frenvi?</h3>
      <p>Payments for services on Frenvi are processed securely through the app. Users can choose from various payment options, including credit/debit cards, digital wallets, and cash on delivery.</p>
      <h3>What if I'm not satisfied with the service provided?</h3>
      <p>If you're not satisfied with the service provided, you can leave a review and rating for the service provider. Additionally, you can contact our customer support team to address any concerns or issues.</p>
      <h3>Is my personal information safe on Frenvi?</h3>
      <p>Yes, we take the privacy and security of our users' personal information seriously. We employ industry-standard security measures to safeguard your data.</p>
      <h3>How can I become a service provider on Frenvi?</h3>
      <p>If you're interested in becoming a service provider on Frenvi, you can sign up through the app and undergo a verification process. Once verified, you can start browsing and accepting tasks in your area.</p>
      <h3>Is Frenvi available in my area?</h3>
      <p>Frenvi is currently available in select cities and regions. You can check the app to see if our services are available in your area.</p>
      <h3>How can I contact Frenvi for support?</h3>
      <p>For any assistance or support inquiries, you can email us at info@frenvi.co. Our customer support team will be happy to assist you with any questions or concerns you may have.</p>
    `
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    content: `
      <h2>Privacy Policy</h2>
      <p><em>Last updated: January 08, 2025</em></p>
      <p>This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information when You use the Service and tells You about Your privacy rights and how the law protects You.</p>
      <p>We use Your Personal data to provide and improve the Service. By using the Service, You agree to the collection and use of information in accordance with this Privacy Policy.</p>
      <h3>Interpretation</h3>
      <p>The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.</p>
      <ul>
        <li><strong>Account</strong> means a unique account created for You to access our Service or parts of our Service.</li>
        <li><strong>Application</strong> refers to frenvi, the software program provided by the Company.</li>
        <li><strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to frenvi.</li>
        <li><strong>Country</strong> refers to: Telangana, India</li>
        <li><strong>Device</strong> means any device that can access the Service such as a computer, a cellphone or a digital tablet.</li>
        <li><strong>Personal Data</strong> is any information that relates to an identified or identifiable individual.</li>
        <li><strong>Service</strong> refers to the Application.</li>
        <li><strong>Service Provider</strong> means any natural or legal person who processes the data on behalf of the Company. It refers to third-party companies or individuals employed by the Company to facilitate the Service, to provide the Service on behalf of the Company, to perform services related to the Service or to assist the Company in analyzing how the Service is used.</li>
        <li><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</li>
      </ul>
      <h3>Collecting and Using Your Personal Data</h3>
      <h4>Types of Data Collected</h4>
      <h5>Personal Data</h5>
      <p>While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include :</p>
      <ul>
        <li>Email address</li>
        <li>First name and last name</li>
        <li>Phone number</li>
        <li>Address, State, Province, ZIP/Postal code, City</li>
      </ul>
      <h5>Information Collected while Using the Application</h5>
      <p>While using Our Application, in order to provide features of Our Application, We may collect, with Your prior permission:</p>
      <ul>
        <li>Information regarding your location</li>
        <li>Pictures and other information from your Device's camera and photo library</li>
      </ul>
      <p>We use this information to provide features of Our Service, to improve and customize Our Service. The information may not uploaded to the Company's servers and/or a Service Provider's server.</p>
      <p>You can enable or disable access to this information at any time, through Your Device settings.</p>
      <h4>Use of Your Personal Data</h4>
      <p>The Company may use Personal Data for the following purposes:</p>
      <ul>
        <li><strong>To provide and maintain our Service</strong>, including to monitor the usage of our Service.</li>
        <li><strong>To manage Your Account</strong>: to manage Your registration as a user of the Service. The Personal Data You provide can give You access to different functionalities of the Service that are available to You as a registered user.</li>
        <li><strong>For the performance of a contract</strong>: the development, compliance and undertaking of the purchase contract for the products, items or services You have purchased or of any other contract with Us through the Service</li>
        <li><strong>To contact You</strong>: To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication, such as a mobile application's push notifications regarding updates or informative communications related to the functionalities, products or contracted services, including the security updates, when necessary or reasonable for their implementation.</li>
        <li><strong>To provide You</strong> with news, special offers and general information about other goods, services and events which we offer that are similar to those that you have already purchased or enquired about unless You have opted not to receive such information.</li>
        <li><strong>To manage Your requests</strong>: To attend and manage Your requests to Us.</li>
      </ul>
      <h4>Delete Your Personal Data</h4>
      <p>You have the right to delete or request that We assist in deleting the Personal Data that We have collected about You.</p>
      <p>Our Service may give You the ability to delete certain information about You from within the Service.</p>
      <p>You may update, amend, or delete Your information at any time by signing in to Your Account, if you have one, and visiting the account settings section that allows you to manage Your personal information. You may also contact Us to request access to, correct, or delete any personal information that You have provided to Us.<a href="#">Click Here</a></p>
      <h3>Children's Privacy</h3>
      <p>Our Service does not address anyone under the age of 18. We do not knowingly collect personally identifiable information from anyone under the age of 18. If You are a parent or guardian and You are aware that Your child has provided Us with Personal Data, please contact Us. If We become aware that We have collected Personal Data from anyone under the age of 18 without verification of parental consent, We take steps to remove that information from Our servers.</p>
      <p>If We need to rely on consent as a legal basis for processing Your information and Your country requires consent from a parent, We may require Your parent's consent before We collect and use that information.</p>
      <h3>Changes to this Privacy Policy</h3>
      <p>We may update Our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page.</p>
      <p>We will let You know via email and/or a prominent notice on Our Service, prior to the change becoming effective and update the "Last updated" date at the top of this Privacy Policy.</p>
      <p>You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.</p>
      <p>This Privacy Policy ("Policy") outlines the manner in which Choula Startup Pvt Ltd ("Choula Startup," "we," "us," or "our") collects, utilizes, and safeguards your personal information when you engage with the Frenvi application ("App") and its associated services. By accessing or utilizing the App, you consent to the collection, use, and disclosure of your personal information as outlined in this Policy.</p>
      <h3>Personal Information We Collect</h3>
      <p><strong>Personal Information Provided by You:</strong> When using the App, you may voluntarily furnish personal details such as your name, email address, phone number, and payment information.</p>
      <p><strong>Personal Information Collected by Us and/or Our Frenvi Providers:</strong> Additionally, during your interaction with the App, we and/or our Frenvi providers may gather personal information from you, including but not limited to your location details, device specifics, and usage patterns.</p>
      <h3>Non-Personal Information/Data</h3>
      <p>Apart from personal information, we may also gather non-personal information or data, which is not directly associated with your identity. This may include aggregated usage statistics and demographic information.</p>
      <h3>How We/Our Frenvi App and Web Providers Use Your Personal Information</h3>
      <p>We and/or our Frenvi app and web providers may utilize your personal information for various purposes, including but not limited to:</p>
      <ul>
        <li>Enhancing, maintaining, and optimizing the App and its associated services;</li>
        <li>Communicating pertinent updates and account-related information to you;</li>
        <li>Tailoring and personalizing your experience within the App;</li>
        <li>Facilitating transactional processes and payments;</li>
        <li>Addressing inquiries, requests, and feedback from you;</li>
        <li>Upholding our Terms and other pertinent policies; and</li>
        <li>Abiding by legal obligations and regulatory requirements.</li>
      </ul>
      <h3>Sharing of Your Personal Information</h3>
      <p>We may disclose your personal information to the following entities:</p>
      <ul>
        <li><strong>Service Providers:</strong> Third-party service providers may receive your information to aid us in operating the App and delivering related services.</li>
        <li><strong>Business Partners:</strong> Your information may be shared with business partners offering products or services that align with your interests.</li>
        <li><strong>Legal Requirements:</strong> In response to legal proceedings or obligations, we may divulge your information, as mandated by law or regulatory authorities.</li>
        <li><strong>Safety and Security:</strong> Your information may be disclosed to safeguard the welfare and security of our users, employees, or the general public, or to prevent fraudulent activities or misuse.</li>
      </ul>
      <h3>Retention Policy</h3>
      <p>We retain your personal information for the duration necessary to fulfill the outlined purposes in this Policy, unless prolonged retention is necessitated by legal or regulatory obligations.</p>
      <h3>How Choula Startup Pvt Ltd Protects Your Information</h3>
      <p>We employ reasonable security measures to safeguard your personal information against unauthorized access, disclosure, alteration, or destruction. However, it's important to note that no method of transmission over the internet or electronic storage can guarantee absolute security.</p>
      <h3>Changes in this Privacy Policy and Other Terms</h3>
      <p>We reserve the right to revise this Policy periodically by posting an updated version on the App. The updated Policy becomes effective upon posting. Your continued use of the App following any modifications constitutes acceptance of the revised terms.</p>
      <h3>Contact Us</h3>
      <p>Should you have queries or concerns regarding this Policy, feel free to reach out to us at info@frenvi.co.</p>
      <p>By utilizing the Frenvi application, you acknowledge your comprehension, agreement, and consent to the terms stipulated within this Privacy Policy. Failure to agree to these terms prohibits your access to or use of the App.</p>
    `
  },
  'terms-conditions': {
    title: 'Terms and Conditions',
    content: `
      <h2>Terms and Conditions</h2>
      <p>Thank you for using Frenvi.co. This platform is owned by Choula Startup Private Limited (hereinafter referred to as "Frenvi"). By accessing or using Frenvi, you indicate your unconditional acceptance of these terms & conditions. We reserve the right to update or revise these terms at any time. Continued use of the platform after changes are made constitutes your acceptance of those changes.</p>
      <p>Frenvi is designed to connect local talent with real-world job opportunities in a secure and efficient environment. All services and information provided on Frenvi constitute an "invitation to offer." Frenvi reserves the right to accept or reject any offer.</p>
      <h3>1. Eligibility to Use Frenvi</h3>
      <p>Use of Frenvi is available only to persons legally eligible to enter contracts under applicable laws. If you are under 18 years of age or otherwise deemed incompetent to contract under the Indian Contract Act, 1872, you are not eligible to use Frenvi. We reserve the right to terminate accounts if we discover ineligibility.</p>
      <h3>2. Registration & Membership</h3>
      <p>You can browse Frenvi as a guest, but registration is required for job applications and postings. As a registered member, you agree to provide accurate, current, and complete information. Frenvi reserves the right to revoke or terminate accounts without prior notice if false information is provided or if misuse is detected.</p>
      <h3>3. Electronic Communications</h3>
      <p>By using Frenvi, you agree to receive electronic communications from us, including notifications, updates, and promotional messages. These communications are legally equivalent to written communications.</p>
      <h3>4. Reviews, Feedback & Submissions</h3>
      <p>All feedback, reviews, comments, or suggestions submitted to Frenvi become our exclusive property. By submitting any content, you grant us full rights to use, modify, and distribute it without any obligation to compensate you.</p>
      <p><strong>You also agree that:</strong></p>
      <ul>
        <li>Your feedback will not violate any third-party rights, including copyright or trademarks.</li>
        <li>Your comments will not contain unlawful, threatening, or abusive content.</li>
        <li>You will not post spam, advertisements, or solicitations.</li>
        <li>Frenvi reserves the right to remove or edit any submissions that violate our policies.</li>
      </ul>
      <h3>5. Accuracy of Information</h3>
      <p>Frenvi strives to provide accurate job listings, profiles, and pricing information. However, errors may occur. If incorrect information is found, Frenvi reserves the right to modify, update, or cancel listings at its sole discretion.</p>
      <h3>6. Payments & Transactions</h3>
      <p>Frenvi processes job-related payments securely, but we are not responsible for any disputes between users regarding payments.</p>
      <p>Transaction fees may apply for certain services, and all payments are final unless otherwise stated.</p>
      <h3>7. Account Suspension & Termination</h3>
      <p>Frenvi reserves the right to suspend or terminate any account without notice if it violates our terms, engages in fraudulent activities, or disrupts the platform's operations.</p>
      <h3>8. Limitation of Liability</h3>
      <p>Frenvi is a marketplace platform and does not guarantee job security, employer credibility, or work quality. We shall not be liable for any loss, damages, or disputes arising from the use of our services.</p>
      <h3>9. Governing Law & Jurisdiction</h3>
      <p>These terms are governed by the laws of India, and any disputes shall be subject to the exclusive jurisdiction of courts in Hyderabad, Telangana.</p>
      <h3>10. Contact Information</h3>
      <p>For any queries or support, contact us at info@frenvi.co</p>
      <p>By using Frenvi, you agree to these terms and commit to using the platform responsibly.</p>
    `
  },
  'whistleblower-policy': {
    title: 'Whistle Blower Policy',
    content: `
      <h2>Whistle Blower Policy</h2>
      <p><strong>Objective:</strong> The whistle blower Policy ("Policy") of Choula Start up Private Limited ("the Company") aims to provide a mechanism for employees, contractors, and stakeholders to report concerns about unethical behaviour, violations of laws or regulations, or breaches of company policies in a confidential and secure manner.</p>
      <p><strong>Scope:</strong> This Policy applies to all employees, contractors, vendors, suppliers, and other stakeholders of Choula Start up Private Limited, including those associated with the Frenvi application ("the App").</p>
      <h3>Reporting Mechanism</h3>
      <ul>
        <li>Concerns or complaints related to misconduct, illegal activities, or policy violations should be reported in writing via email to choula@frenvi.co.</li>
        <li>Alternatively, concerns can be submitted anonymously through the Company's anonymous reporting hotline at choula.frenvi@gmail.com.</li>
      </ul>
      <p><strong>Protection against Retaliation:</strong> Choula Start up Private Limited prohibits retaliation against individuals who report concerns or complaints in good faith. Retaliation in any form, including harassment or discrimination, will not be tolerated and may result in disciplinary action, up to and including termination of employment.</p>
      <p><strong>Confidentiality:</strong> The Company is committed to maintaining the confidentiality of whistle blowers to the fullest extent possible, consistent with applicable laws and regulations. However, confidentiality cannot be guaranteed in all circumstances, especially where legal obligations require disclosure.</p>
      <h3>Investigation Process</h3>
      <ul>
        <li>All reports received under this Policy will be promptly and thoroughly investigated by the Board of Directors or the designated investigative team.</li>
        <li>Whistle blowers may be requested to provide additional information or assistance during the investigation process.</li>
      </ul>
      <p><strong>Non-Retaliation Obligation:</strong> Managers and employees are obligated to refrain from engaging in any form of retaliation against individuals who report concerns or complaints in good faith.</p>
      <p><strong>False Reports:</strong> Any individual found to have knowingly made false or malicious reports under this Policy will be subject to disciplinary action, up to and including termination of employment.</p>
      <p><strong>Anonymous Reporting:</strong> The Company recognizes the importance of allowing individuals to report concerns anonymously. However, anonymous reports may limit the Company's ability to fully investigate and address the reported issues.</p>
      <p><strong>Communication and Awareness:</strong> Choula Start up Private Limited will communicate the existence and provisions of this Policy to all employees and stakeholders and provide training and awareness programs on whistleblowing procedures and the importance of reporting misconduct.</p>
      <p><strong>Policy Review:</strong> This Policy will be periodically reviewed and updated as necessary to ensure its effectiveness and compliance with applicable laws and regulations.</p>
      <p><strong>Contact Information:</strong> For inquiries or assistance regarding this Policy, please contact the Board of Directors at the following email address: choula@frenvi.co.</p>
      <p><strong>Approval and Implementation:</strong> This Policy is approved by the Board of Directors and comes into effect immediately upon approval.</p>
      <p>By adhering to this whistle blower Policy, Choula Start up Private Limited demonstrates its commitment to promoting a culture of transparency, integrity, and accountability within the organization and the Frenvi application ecosystem.</p>
    `
  },
  'refund-policy': {
    title: 'Refund Policy',
    content: `
      <h2>Refund Policy</h2>
      <h3>Objective</h3>
      <p>This Refund Policy ("Policy") governs the terms and conditions for requesting and processing refunds for services provided through the Frenvi application ("the App"). By using the App, you agree to comply with the terms outlined in this Policy.</p>
      <h3>Refund Eligibility</h3>
      <p>Refunds may be issued under the following circumstances:</p>
      <ul>
        <li>Service provider fails to deliver the agreed-upon service.</li>
        <li>Service provided does not meet the quality standards as described.</li>
        <li>Payment made in error or due to technical issues.</li>
      </ul>
      <p>Refunds will not be provided for:</p>
      <ul>
        <li>Services that have been completed and delivered as agreed.</li>
        <li>Change of mind or user dissatisfaction without valid reasons.</li>
        <li>User error in providing incorrect task details or requirements.</li>
      </ul>
      <h3>Refund Request Process</h3>
      <p>Users must submit a refund request within two working days of the service delivery date.</p>
      <p>Refund requests should be made through the App's customer support feature or by emailing info@frenvi.co with relevant details and supporting evidence.</p>
      <h3>Refund Evaluation</h3>
      <p>All refund requests will be evaluated by our customer support team.</p>
      <p>Refunds will be granted at the discretion of the Company based on the validity of the request and compliance with this Policy.</p>
      <h3>Refund Process</h3>
      <p>If a refund is approved, the amount will be credited back to the original payment method used for the transaction.</p>
      <p>Refunds may take up to seven working days to process, depending on the payment provider and banking institutions involved.</p>
      <h3>Partial Refunds</h3>
      <p>In some cases, partial refunds may be granted based on the extent of service completion or other relevant factors.</p>
      <h3>Contact Information</h3>
      <p>For any questions or concerns regarding refunds, please contact our customer support team at info@frenvi.co.</p>
      <h3>Policy Changes</h3>
      <p>The Company reserves the right to modify, update, or revise this Refund Policy at any time without prior notice. Any changes to the Policy will be effective immediately upon posting on the App.</p>
      <p>By using the Frenvi application, you acknowledge that you have read, understood, and agree to the terms of this Refund Policy. If you do not agree to these terms, you should refrain from using the App.</p>
    `
  },
  'frenvi-policies': {
    title: 'Frenvi Policies',
    content: `
      <h2>Frenvi Policies</h2>
      <p><em>Effective Date: February 14, 2025</em></p>
      <p>At Frenvi, we are committed to providing a seamless experience for both clients (task posters) and service providers (task acceptors). These policies outline the terms related to cancellation, refunds, returns, shipping, and delivery within the Frenvi platform.</p>
      <h3>1. Cancellation Policy</h3>
      <h4>For Clients (Task Posters)</h4>
      <ul>
        <li>A task can be canceled free of charge up to 1 hour before the scheduled start time.</li>
        <li>If canceled within 1 hour of the task start time or after the task has begun, cancellation charges will be applicable.</li>
        <li>If a client fails to notify about a cancellation and the service provider arrives at the location, a no-show fee (minimum 20% of task value) will be charged.</li>
      </ul>
      <h4>For Service Providers (Task Acceptors)</h4>
      <ul>
        <li>If a service provider cancels within 1 hour of the task start time, they may face penalties, such as temporary suspension from accepting tasks.</li>
        <li>Repeated last-minute cancellations may lead to a temporary or permanent account ban.</li>
      </ul>
      <h4>Platform Cancellations</h4>
      <p>Frenvi reserves the right to cancel any task under circumstances such as:</p>
      <ul>
        <li>Violation of Frenvi Terms of Service.</li>
        <li>Unavailability of service providers.</li>
        <li>Fraudulent activity.</li>
      </ul>
      <p>In such cases, the client will receive a full refund within 5-7 business days.</p>
      <h3>2. Refund Policy</h3>
      <p>Due to the nature of Frenvi's on-demand service model, refunds are limited to specific situations.</p>
      <h4>Eligible Refund Cases</h4>
      <ul>
        <li><strong>Task Not Completed:</strong> If the service provider fails to appear or does not complete the task, the client is eligible for a full refund.</li>
        <li><strong>Service Quality Issues:</strong> If the task was completed but did not meet the agreed quality, clients may raise a dispute within 48 hours.</li>
        <li><strong>Overpayment or Duplicate Payment:</strong> If a client is charged twice, the extra charge will be refunded within 5-7 business days.</li>
      </ul>
      <h4>Non-Refundable Cases</h4>
      <ul>
        <li>If the service was completed as agreed and the client later changes their mind.</li>
        <li>If the client cancels after the task has started, cancellation charges will apply.</li>
        <li>If a client or service provider violates Frenvi's Code of Conduct.</li>
      </ul>
      <h4>Refund Processing Time</h4>
      <ul>
        <li><strong>Online Payments:</strong> Refunds to the original payment method take 5-7 business days.</li>
        <li><strong>UPI or Wallet Payments:</strong> Refunds are processed within 24-48 hours.</li>
        <li><strong>Cash Transactions:</strong> No refunds are applicable for cash-based transactions.</li>
      </ul>
      <h3>3. Cash After Work Policy</h3>
      <p>Frenvi offers a "Cash After Work" option, allowing clients to pay service providers directly in cash after task completion.</p>
      <h4>Terms & Conditions for Cash Payments</h4>
      <ul>
        <li>Clients must confirm payment within the app after paying in cash.</li>
        <li>Disputes related to cash transactions are not covered under the refund policy.</li>
        <li>Service providers must report non-payment issues within 24 hours for resolution.</li>
      </ul>
      <h3>4. Return Policy</h3>
      <h4>Service-Based Return Policy</h4>
      <p>Since Frenvi provides services rather than physical products, standard return policies do not apply. However, in cases where a service was not performed as promised, clients may request a refund within 48 hours of task completion.</p>
      <h3>5. Shipping & Delivery Policy</h3>
      <h4>For Service-Based Transactions</h4>
      <p><strong>Instant Bookings:</strong> Most services are available for booking within a few hours, subject to provider availability.</p>
      <p><strong>Scheduled Bookings:</strong> Clients can schedule tasks in advance, with confirmation provided upon booking.</p>
      <h4>For Physical Deliveries (If Applicable)</h4>
      <p><strong>Delivery Time:</strong> Orders (if applicable) are shipped within 24 hours, excluding Sundays and national holidays.</p>
      <p><strong>Delivery Partners:</strong> We work with leading courier services to ensure timely and secure deliveries.</p>
      <p><strong>Delivery Locations:</strong> Frenvi delivers across India. Remote areas may take 1-2 weeks for delivery.</p>
      <p><strong>Delays:</strong> Unforeseen delays due to logistics challenges are not under Frenvi's control. If your order is delayed beyond 7 days, please contact our support team.</p>
      <h3>6. Service Dispute Resolution</h3>
      <p>For disputes between clients and service providers, Frenvi provides a structured resolution process:</p>
      <h4>Steps for Dispute Resolution</h4>
      <ol>
        <li><strong>Raise a Dispute:</strong> Clients must report issues within 48 hours of task completion via the Frenvi app.</li>
        <li><strong>Provide Evidence:</strong> Both parties should submit relevant proof, such as chat records or images.</li>
        <li><strong>Frenvi Investigation:</strong> The case will be reviewed within 3-5 business days.</li>
        <li><strong>Final Decision:</strong> Frenvi will determine if a full or partial refund is applicable.</li>
      </ol>
      <p>Frenvi's decision is final and binding.</p>
      <h3>7. Contact & Support</h3>
      <p>For assistance, reach out to Frenvi Support via:</p>
      <ul>
        <li><strong>Email:</strong> info@frenvi.co</li>
        <li><strong>WhatsApp Support:</strong> Available in-app</li>
        <li><strong>Help Center:</strong> Visit the FAQ section in the Frenvi app</li>
      </ul>
      <h3>Final Notes</h3>
      <p>Frenvi reserves the right to update this policy without prior notice. Users are advised to review it periodically.</p>
    `
  },
  'shipping-delivery-policies': {
    title: 'Shipping and Delivery Policy',
    content: `
      <h2>Shipping and Delivery Policy</h2>
      <p><em>Effective Date: February 14, 2025</em></p>
      <p>At Frenvi, we strive to offer a seamless experience for both clients (task posters) and service providers (task acceptors). These policies cover returns, refunds, cancellations, shipping, and delivery applicable within the Frenvi ecosystem.</p>
      <h3>1. Return Policy</h3>
      <p>Since Frenvi is a service-based platform, standard return policies do not apply. However, if Frenvi facilitates the sale of physical products through its platform, the following conditions will apply:</p>
      <ul>
        <li>Products must be returned within 7 days from the date of delivery</li>
        <li>Products must be in original condition with all tags attached, along with the original packing materials, invoice, and courier receipt.</li>
        <li>Products that are used, damaged, altered, or missing accessories will not be eligible for return.</li>
        <li>Certain items like perishable goods, hygiene-related products, or personalized/custom-made products are non-returnable.</li>
        <li>For services, if a service provider fails to deliver the promised service, customers can raise a complaint within 48 hours of task completion for review and possible resolution.</li>
      </ul>
      <h3>2. Refund Policy</h3>
      <h4>For Physical Product Orders</h4>
      <p>Once a returned product is received and verified, Frenvi will initiate the refund instantly to the original payment method. Refunds typically take:</p>
      <ul>
        <li><strong>UPI/Wallets:</strong> 24-48 hours</li>
        <li>Credit/Debit Cards & Net Banking: 5-7 business days</li>
        <li>Cash on Delivery (COD) Refunds: Processed via UPI or bank transfer after verification</li>
      </ul>
      <h4>For Service-Based Transactions</h4>
      <p>Due to the on-demand nature of services, refunds are only applicable in the following scenarios:</p>
      <ul>
        <li>The service provider fails to show up for the task.</li>
        <li>The task is not completed as per the agreed scope, and a valid dispute is raised within 48 hours.</li>
        <li>Overpayment or duplicate transactions (Refund processed within 5-7 business days).</li>
      </ul>
      <h4>Non-Refundable Cases:</h4>
      <ul>
        <li>If the service was delivered as promised, but the client later changes their mind.</li>
        <li>If the client fails to provide necessary details, access, or materials, leading to service cancellation.</li>
        <li>If the cancellation is made after the task has started.</li>
      </ul>
      <h3>3. Cancellation Policy</h3>
      <h4>For Clients (Task Posters)</h4>
      <ul>
        <li>A task can be canceled free of charge up to 1 hour before the scheduled start time.</li>
        <li>If canceled within 1 hour of the start time or after the task begins, cancellation charges will apply.</li>
        <li>If a client fails to notify about a cancellation and the provider arrives at the location, a no-show fee (20% of task value) will be charged.</li>
      </ul>
      <h4>For Service Providers (Task Acceptors)</h4>
      <ul>
        <li>If a service provider cancels a task within 1 hour of the scheduled start time, penalties may apply.</li>
        <li>Repeated last-minute cancellations may result in a temporary or permanent suspension from the platform.</li>
      </ul>
      <h4>For Product Orders</h4>
      <ul>
        <li>Orders can be cancelled only before they are shipped.</li>
        <li>Once a product is shipped, it cannot be canceled, but it can be returned as per the return policy.</li>
      </ul>
      <h4>Platform-Initiated Cancellations</h4>
      <p>Frenvi reserves the right to cancel a task/order under situations like:</p>
      <ul>
        <li>Fraudulent activity detected.</li>
        <li>Service provider unavailability.</li>
        <li>Violations of Frenvi's policies.</li>
      </ul>
      <p>In such cases, a full refund will be issued within 5-7 business days.</p>
      <h3>4. Shipping & Delivery Policy</h3>
      <h4>For Service-Based Transactions</h4>
      <p><strong>Instant Bookings:</strong> Most services are available for booking within a few hours, subject to provider availability.</p>
      <p><strong>Scheduled Bookings:</strong> Clients can schedule tasks in advance, and a confirmation will be provided upon booking.</p>
      <h4>For Physical Deliveries (If Applicable)</h4>
      <p><strong>Processing Time:</strong> Orders are processed and shipped within 24 hours (excluding Sundays and national holidays).</p>
      <h4>Delivery Time:</h4>
      <ul>
        <li><strong>Metro Cities:</strong> 3-4 business days</li>
        <li><strong>Non-Metro Locations:</strong> 5-7 business days</li>
        <li><strong>Remote Areas:</strong> 1-2 weeks</li>
      </ul>
      <p><strong>Courier Partners:</strong> Frenvi partners with leading logistics companies to ensure safe and timely deliveries.</p>
      <p><strong>Shipping Charges:</strong> Charges (if any) will be displayed at checkout.</p>
      <p><strong>Delays:</strong> Unexpected delays due to logistics issues, weather conditions, or other external factors are not under Frenvi's control.</p>
      <p>If a shipment is untraceable or significantly delayed, Frenvi reserves the right to cancel the order and process a full refund.</p>
      <h3>5. Dispute Resolution for Services</h3>
      <p>Frenvi provides a structured process for handling disputes between clients and service providers:</p>
      <h4>Steps for Dispute Resolution</h4>
      <ol>
        <li><strong>Raise a Complaint:</strong> Clients must report service-related issues within 48 hours of task completion.</li>
        <li><strong>Submit Evidence:</strong> Both parties should provide relevant proof (e.g., chat logs, before/after pictures).</li>
        <li><strong>Frenvi Review:</strong> Our support team will investigate and provide a resolution within 3-5 business days.</li>
        <li><strong>Final Decision:</strong> Frenvi will decide if a partial/full refund or task redo is applicable.</li>
      </ol>
      <p><strong>Note:</strong> Frenvi's decision on disputes is final and binding.</p>
      <h3>6. Cash After Work Policy</h3>
      <p>Frenvi allows clients to pay service providers directly in cash after task completion.</p>
      <h4>Cash Payment Terms:</h4>
      <ul>
        <li>Clients must confirm cash payment in the Frenvi app after paying the provider.</li>
        <li>Disputes involving cash transactions are not covered under the refund policy.</li>
        <li>Service providers must report non-payment issues within 24 hours for resolution.</li>
      </ul>
      <h3>7. Contact & Support</h3>
      <p>For any refunds, cancellations, or disputes, please contact:</p>
      <ul>
        <li><strong>Email:</strong> info@frenvi.co</li>
        <li><strong>WhatsApp Support:</strong> Available in-app</li>
        <li><strong>Help Center:</strong> Visit the FAQ section in the Frenvi app</li>
      </ul>
      <h3>Final Notes</h3>
      <p>Frenvi reserves the right to update this policy without prior notice. Users are encouraged to review it periodically.</p>
    `
  }
}

function Policies() {
  const { policy } = useParams()
  const policyData = policies[policy]

  if (!policyData) {
    return (
      <div className="policy-page">
        <h1>Policy Not Found</h1>
        <p>The policy you're looking for doesn't exist.</p>
        <Link to="/" className="back-link">← Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="policy-page">
      <div className="policy-content">
        <Link to="/" className="back-link">← Back to Home</Link>
        <div dangerouslySetInnerHTML={{ __html: policyData.content }} />
      </div>
    </div>
  )
}

export default Policies