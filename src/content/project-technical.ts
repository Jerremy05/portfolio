/** Technical walkthroughs grounded in the supplied workflow screenshots and demo descriptions.
 *  Production checks are explicitly distinguished from demonstrated implementation. */
export const projectTechnical: Record<string, { title: string; body: string }[]> = {
  "site-1": [
    {
      "title": "Webhook-based tool execution",
      "body": "Vapi is the conversational front end; n8n exposes separate webhook entry points for GetSlots, BookSlots, UpdateSlots, CancelSlots and CallResults. Each operation has its own execution path and response, so the voice agent can call the appropriate function instead of treating all appointment requests as one generic prompt."
    },
    {
      "title": "Availability calculation",
      "body": "GetSlots passes the webhook payload through a JavaScript Code node and an Edit Fields mapping step before querying Google Calendar availability. An IF node branches on availability; the alternative path retrieves calendar events, extracts start/end timestamps, sorts them, formats available time ranges and returns the result through Respond to Webhook."
    },
    {
      "title": "Validated booking and persistence",
      "body": "BookSlots maps the booking-tool arguments and checks whether required information is present. JavaScript handles JSON escaping and time conversion, then Google Calendar creates the event. Success and error branches construct separate webhook responses for Vapi; a confirmed booking also maps the appointment fields and logs them in Airtable."
    },
    {
      "title": "Rescheduling, cancellation and call logging",
      "body": "UpdateSlots and CancelSlots validate their input, look up the original appointment record in Airtable, then update or delete the linked calendar event and update the record. A missing-input branch returns an error rather than changing the calendar. CallResults maps call arguments into an Airtable create/update operation."
    },
    {
      "title": "Production validation",
      "body": "The screenshot establishes separate operations and explicit error branches. A live deployment should also test overlapping booking attempts, calendar time zones, record/event ID consistency and webhook authentication before claiming collision-free scheduling."
    }
  ],
  "site-2": [
    {
      "title": "Event trigger and state routing",
      "body": "Zapier uses Asana's Updated Task trigger, followed by a Paths split. The five configured branches are Ready to Start, No Response, Quoted, Approved, and Paid and Closed. Each branch evaluates its own path conditions against the task state before executing its associated actions."
    },
    {
      "title": "Client setup and follow-up sequencing",
      "body": "Ready to Start creates a named Google Drive folder and an Asana lead subtask. No Response and Quoted send stage-specific Gmail follow-ups, wait through Delay by Zapier, search for an email using Find Email, and apply a Filter before allowing a second follow-up."
    },
    {
      "title": "Approval and retention",
      "body": "Approved retrieves the welcome-guide PDF from Drive, passes information into AI by Zapier for a personalized welcome email, and sends it with Gmail. Paid and Closed searches for the corresponding Asana task, applies a condition filter, generates a personalized retention recommendation and sends the resulting email."
    },
    {
      "title": "Execution boundaries",
      "body": "Asana is the workflow state source, while Zapier handles routing and cross-app side effects. Because Updated Task can fire on subsequent edits, production testing should verify transition guards and idempotency so a repeated update does not recreate folders or resend messages. The exact path expressions are not visible in the screenshot."
    }
  ],
  "site-3": [
    {
      "title": "GET and POST webhook routing",
      "body": "The n8n Webhook node exposes separate GET and POST outputs. GET goes through an IF condition and Respond to Webhook, providing a distinct validation/response path. POST events pass through a Filter before any document retrieval or model execution, keeping nonmatching events out of the AI pipeline."
    },
    {
      "title": "Document-grounded prompt construction",
      "body": "A Google Docs Get a Document node retrieves the business reference material. The document content and incoming message provide context for the AI Agent, whose chat-model connection uses OpenRouter. Simple Memory supplies conversational context for follow-up questions rather than requiring each message to be handled independently."
    },
    {
      "title": "Response transport",
      "body": "The AI Agent's output is passed to an HTTP Request node, separating language generation from delivery through the messaging integration. The integration needs to map the incoming conversation identifier to the outbound recipient so the response reaches the original conversation."
    },
    {
      "title": "Production validation",
      "body": "The exact verification token, request schema, model, memory session key and outbound endpoint are not exposed in the screenshot. Before live deployment, verify webhook authenticity, per-user memory isolation, duplicate-event handling and fallback behavior when the knowledge source or model is unavailable."
    }
  ],
  "site-4": [
    {
      "title": "Webhook intake and company enrichment",
      "body": "The Zap starts with Webhooks by Zapier receiving lead data. Formatter by Zapier extracts the company URL, followed by a second Webhooks action labeled Leads Enrichment Using Apollo. This is the enrichment integration; AI by Zapier is used later for personalized outreach rather than as the primary company-data source."
    },
    {
      "title": "Rule-based classification",
      "body": "A Paths step separates high-priority leads, low-priority leads and leads requiring review. High-priority records are written to Google Sheets, notify the sales team through Slack, and pass through AI by Zapier to generate an email sent through Gmail. Low-priority leads take a separate notification path."
    },
    {
      "title": "Review and secondary classification",
      "body": "Leads needing review are first recorded in Google Sheets, then sent through a second Paths split for high priority, low priority or manual classification. The high-priority review path includes email creation/sending, a 12-hour Delay step and a spreadsheet cleanup action; the manual path creates a row for review."
    },
    {
      "title": "Data-quality controls",
      "body": "Path conditions determine which enriched values qualify a lead for each route. Missing enrichment results must remain unknown, not be replaced with invented company facts. The exact thresholds and cleanup scope require configuration review, especially before deleting spreadsheet rows or rerunning the same lead."
    }
  ],
  "site-5": [
    {
      "title": "Scheduled attachment ingestion",
      "body": "The Make scenario begins with Gmail Watch Emails, configured on a 15-minute schedule in the screenshot. A filter restricts the messages that continue, and Gmail List Email Attachments and Media extracts the attachment bundles. A second connection filter controls which attachments proceed to AI processing."
    },
    {
      "title": "File analysis and transformation",
      "body": "Gemini Upload a File receives the attachment for analysis; a separate Generate a Response module produces a new filename. Make maps the resulting filename and attachment data into Google Drive Upload a File, separating content-based naming from the actual storage operation."
    },
    {
      "title": "Storage, audit record and notification",
      "body": "The uploaded attachment is followed by Google Sheets Add a Row (Save attachments log), then Gmail Send an Email to notify the relevant recipient. The sequence ties the stored file to a tracking record before the notification step; destination folders and field mappings are configuration inputs."
    },
    {
      "title": "Execution boundary",
      "body": "The screenshot shows the scenario as inactive, not a measured production schedule. A live run should verify supported file formats, duplicate message/attachment identifiers, safe filenames, storage permissions, and what happens if upload succeeds but logging or notification fails."
    }
  ],
  "site-6": [
    {
      "title": "Source-file trigger and filtering",
      "body": "Zapier monitors a Google Drive folder through New File in Folder. A Filter by Zapier step checks the source/client condition before passing the file into AI by Zapier. The AI first generates a transcription, then a separate action generates two blog-post outputs from that source."
    },
    {
      "title": "Content validation",
      "body": "Formatter by Zapier counts words in the generated content, followed by a minimum-content Filter. A Paths action checks that the required content exists and branches into two independently conditioned outputs, so an absent or insufficient draft should not enter its normal publishing path."
    },
    {
      "title": "Publishing integration",
      "body": "Each path ends with a Facebook Pages Create Page Post action. The generated draft is mapped into the publishing step rather than manually copied between apps. These are actual publishing actions in the workflow screenshot, not merely draft-storage actions."
    },
    {
      "title": "Approval boundary",
      "body": "The content-quality filters shown check machine-readable conditions, not necessarily factual accuracy or brand approval. The demo describes human review as the intended process, but an explicit approval gate is not visible in this captured Zap. Keep publishing disabled until a human-review gate is configured and verified, and test duplicate source-file events before activation."
    }
  ],
  "site-7": [
    {
      "title": "Trigger and Xero API request",
      "body": "Make starts with Asana Watch Completed Tasks, then queries Xero using a GET request to the BankTransactions resource with a date-based where condition visible in the module label. The completed task is the handoff context; the selected date expression controls which transaction records are returned."
    },
    {
      "title": "Iteration and staging",
      "body": "A Router splits the result into two ordered routes. The first uses an Iterator to process each transaction from the returned collection and Google Sheets Add a Row to stage the mapped fields. The spreadsheet acts as an intermediate tabular buffer for contact, date, amount and reference values."
    },
    {
      "title": "Aggregation and file delivery",
      "body": "The second route uses a one-minute Sleep, Sheets Get Range Values and a Text Aggregator to produce a text/CSV-style export. Asana Upload an Attachment associates the generated export with the relevant task. Sheets Clear Values from a Range removes the temporary staged data after the attachment step."
    },
    {
      "title": "Batch reliability",
      "body": "A fixed delay is not proof that all rows have been written. Before production, test empty responses, large transaction batches, API pagination, CSV escaping and concurrent runs sharing the staging range. Cleanup should be scoped to the current export and occur only after successful attachment."
    }
  ],
  "site-8": [
    {
      "title": "Form intake and resume extraction",
      "body": "An n8n On Form Submission trigger receives the applicant details and CV. The file is uploaded to Google Drive, Edit Fields maps applicant data, and Airtable creates a candidate record. Drive Download File and Extract from File (PDF) provide the resume text, while an Airtable Search Records step retrieves the job posting."
    },
    {
      "title": "AI-assisted matching and conditional routing",
      "body": "An Ollama-backed AI Agent compares the resume with the job requirements. A JavaScript node processes its output before an IF node routes the record to the Potential Hire or Rejected status in Airtable. These are preliminary workflow classifications in the demo, not a verified or appropriate final hiring decision."
    },
    {
      "title": "Questionnaire and follow-up",
      "body": "The potential-candidate branch retrieves related Airtable records and the job description, invokes another Ollama AI Agent to generate a questionnaire, then passes through JavaScript to the next form page. Submitted answers update the existing candidate record. A personalized-email agent and subsequent condition determine the Gmail follow-up path."
    },
    {
      "title": "Scheduling and screening data",
      "body": "A Book Meeting AI Agent has a Google Calendar Create Event tool connected. The resulting scheduling data is processed by JavaScript and written back to the Airtable interview schedule. Further record lookup, an Ollama screening-question agent and Edit Fields prepare the final candidate-record update."
    },
    {
      "title": "Human oversight",
      "body": "Production use should require human review before any rejection or advancement decision, compare applicants using relevant job criteria, and verify privacy controls, access permissions, and model-output validation. The shown AI classification is a prototype, not an autonomous hiring recommendation."
    }
  ],
  "site-9": [
    {
      "title": "Document ingestion and embeddings",
      "body": "The n8n File Created workflow downloads a Google Drive document, maps its fields, and sends it to a Supabase Vector Store node. Default Data Loader supplies the document, while Embeddings Ollama converts document content into numerical vectors for semantic similarity retrieval. The source-file metadata mapping makes document records traceable to the originating file."
    },
    {
      "title": "Index lifecycle and stale-data handling",
      "body": "The File Updated branch first deletes a Supabase row associated with the prior document data, then downloads the current version, remaps its fields and sends it through the same vector-storage pipeline. A separate branch labeled File Deleted points to a Supabase Delete a Row node to remove the indexed content."
    },
    {
      "title": "Retrieval-augmented generation",
      "body": "A chat-message trigger invokes the AI Agent with an Ollama Chat Model. The agent has a second Supabase Vector Store node connected as a tool, using Embeddings Ollama for retrieval. The model can query the vector index for relevant document context before generating its response rather than relying solely on its pretrained knowledge."
    },
    {
      "title": "Synchronization and retrieval validation",
      "body": "The screenshot does not expose embedding dimensions, chunk configuration, metadata filters or similarity thresholds. The deletion trigger is labeled File Deleted but the captured event subtitle reads fileCreated; verify the actual deletion event and remove all vectors belonging to a deleted or updated file. Test empty retrieval, stale records and failed re-ingestion before claiming the index always remains current."
    }
  ],
  "jtonecraft": [
    {
      "title": "Form-triggered opportunity creation",
      "body": "WF-01 starts with a GoHighLevel Form Submitted trigger and searches for an existing JToneCraft opportunity. The Opportunity Found branch creates a repeat-enquiry review task; the Not Found branch assigns the instructor, creates the opportunity, removes previous interest/disinterest tags, resets enquiry fields and notifies the instructor. This separates duplicate review from new-opportunity creation."
    },
    {
      "title": "Consent and state-driven follow-up",
      "body": "WF-01 evaluates the saved communication-consent field before activating the follow-up tag and sending acknowledgment SMS/email. The no-consent branch creates a review task. After a wait, it rechecks the active tag and resolves the current open opportunity before moving it to Contacting and initiating the instructor connection. WF-02 listens for the Not Interested SMS response, removes the active tag, removes follow-up enrollment, sets the outcome and conditionally acknowledges the reply."
    },
    {
      "title": "Outcome branching and enrollment logic",
      "body": "WF-03 triggers on a contact change, validates that the Enquiry Outcome field is present, and finds the relevant opportunity. An IF/Else classifier routes Interested, Not Interested, Follow-Up Needed, or No Answer. Interested updates the pipeline, stops active follow-ups and checks Lesson Scheduling Status; booked students receive the relevant enrollment information, while undecided students receive a scheduling task and booking information when email is allowed."
    },
    {
      "title": "Date-based follow-up and booking reconciliation",
      "body": "WF-04 handles confirmed lesson booking by finding the matching open opportunity, moving it to Lesson Booked, stopping email follow-up and updating Lesson Scheduling Status. A missing match creates a booking review task. WF-05 waits until the student's follow-up date and checks eligibility before each of three emails; the active email tag is removed when the sequence ends or eligibility fails."
    },
    {
      "title": "Operational boundary",
      "body": "The workflows use custom fields, opportunity IDs, tags and consent checks as shared state across separate event handlers. Payment verification and marking the opportunity Won remain instructor-controlled. The demo verifies the intended paths, not live-client performance; repeat enquiries, consent revocation and overlapping booking/follow-up events should be tested in the deployment account."
    }
  ],
  "reviewguard": [
    {
      "title": "WooCommerce webhook contract",
      "body": "RG0 receives the WooCommerce order webhook. A condition checks that status equals completed before synchronizing customer and order details into GoHighLevel. A custom PHP filter on woocommerce_webhook_payload reads the order's call_consent metadata and exposes an explicit granted/not_granted value; RG0 sets or clears the saved CRM call consent before triggering delivery processing."
    },
    {
      "title": "Order-level validation and duplicate prevention",
      "body": "RG1 consumes the delivery-completed trigger tag, verifies delivery status and a nonempty Order ID, then compares the current order against Last Processed Order ID. A new order resets review/call state, clears previous tags, records the processed ID and triggers the review follow-up path. Call eligibility is separately evaluated using consent, call DND and phone availability; eligible contacts receive a call-pending tag and feedback-call task, while ineligible calls are marked skipped."
    },
    {
      "title": "Voice AI output and CRM state",
      "body": "The GoHighLevel Voice AI agent uses after-call extraction actions for call result, customer satisfaction, complaint details and opt-out requests. RG2 checks opt-out and revokes call consent/enables call DND if requested; it also checks the processed feedback order ID before recording the result. Satisfaction and call-result branches route positive, neutral, negative, declined, callback, opted-out, wrong-person and unclassified outcomes."
    },
    {
      "title": "Complaint escalation and review separation",
      "body": "Negative feedback flags the complaint, notifies the owner and creates a review task. RG3 independently validates the delivery and order, records the scheduled review order ID, waits, rechecks review eligibility and creates a Google review invitation task when eligible. Compensation is a distinct process; review eligibility should not be based on the customer giving positive feedback or accepting a discount."
    },
    {
      "title": "Order-specific compensation and demo limits",
      "body": "RG4 is triggered by the discount-delivery confirmation tag and validates the approved-pending-delivery state before setting Delivered and clearing the tag. Approval and actual compensation delivery remain manual. The web-call demo transfers extracted feedback to the sample contact and enrolls RG2 manually; live outbound calling, end-to-end feedback enrollment and production webhook authentication were not verified."
    }
  ]
}
