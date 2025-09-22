export default function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-8 text-center text-sm text-muted-foreground">
        <p className="max-w-3xl mx-auto">
          This is an informational tool created to raise awareness. For official procedures and information, please consult your bank, educational institution, and official government websites.
        </p>
        <p className="mt-4">
          © {new Date().getFullYear()} AadhaarAware. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
