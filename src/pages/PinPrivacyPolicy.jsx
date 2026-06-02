import React, { useEffect } from 'react';

export default function PinPrivacyPolicy() {
  useEffect(() => {
    document.title = 'Privacy Policy - Justin Pin App';
  }, []);

  return (
    <main className="min-h-screen bg-white px-6 py-10 text-neutral-900">
      <article className="mx-auto max-w-3xl space-y-6 leading-7">
        <h1 className="text-3xl font-bold leading-tight">Privacy Policy</h1>

        <p>
          <strong>Last updated:</strong> June 2, 2026
        </p>

        <p>
          Justin Pin App is a private content creation and scheduling tool used to help
          create and post product inspiration content to Pinterest.
        </p>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold leading-tight">Information We Collect</h2>
          <p>Justin Pin App may collect limited information needed to operate the app, such as:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Pinterest account authorization information</li>
            <li>Pinterest board and Pin information needed to create or manage Pins</li>
            <li>Product links used for content creation</li>
            <li>Basic app usage information for testing and troubleshooting</li>
          </ul>

          <p>Justin Pin App does not sell personal information.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold leading-tight">How We Use Information</h2>
          <p>We use information only to:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Create and publish Pins to authorized Pinterest boards</li>
            <li>Generate product titles, descriptions, and captions</li>
            <li>Add approved affiliate links to product content</li>
            <li>Test and improve app functionality</li>
            <li>Troubleshoot errors or failed posts</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold leading-tight">Pinterest API Data</h2>
          <p>
            If Justin Pin App connects to Pinterest, it may access Pinterest data only
            after authorization is granted. This access is used only for creating,
            scheduling, or managing Pins on the connected Pinterest account.
          </p>

          <p>
            Justin Pin App does not use Pinterest data for unrelated advertising,
            selling user data, or sharing data with outside parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold leading-tight">Affiliate Links</h2>
          <p>
            Some Pins created through Justin Pin App may contain affiliate links,
            including Amazon affiliate links. This means we may earn a commission from
            qualifying purchases at no extra cost to the buyer.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold leading-tight">Data Sharing</h2>
          <p>Justin Pin App does not sell, rent, or trade user data.</p>

          <p>
            Information may only be shared when required by law, needed to operate the
            app, or required by connected services such as Pinterest or Amazon.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold leading-tight">Data Storage</h2>
          <p>
            Justin Pin App may store limited app data such as generated Pin content,
            product links, and scheduling information. Access tokens and private
            credentials should be stored securely and should never be publicly shared.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold leading-tight">Data Deletion</h2>
          <p>
            If you would like your data deleted or want Pinterest access removed from
            Justin Pin App, contact us using the email below. You can also revoke app
            access through your Pinterest account settings.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold leading-tight">Security</h2>
          <p>
            We take reasonable steps to protect app data and credentials. However, no
            online service can guarantee complete security.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold leading-tight">Changes to This Policy</h2>
          <p>
            This Privacy Policy may be updated as Justin Pin App changes or adds
            features. Any updates will be posted on this page with a new "Last updated"
            date.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-2xl font-semibold leading-tight">Contact</h2>
          <p>
            For questions about this Privacy Policy, contact:
            <br />
            <a className="text-blue-700 underline" href="mailto:nicolejustin1121@gmail.com">
              nicolejustin1121@gmail.com
            </a>
          </p>
        </section>
      </article>
    </main>
  );
}
