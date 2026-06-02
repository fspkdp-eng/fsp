/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { ServicesPage } from "./pages/ServicesPage";
import { PublishingPage } from "./pages/PublishingPage";
import { FormattingPage } from "./pages/FormattingPage";
import { CoverDesignPage } from "./pages/CoverDesignPage";
import { BooksPage } from "./pages/BooksPage";
import { CategoryPage } from "./pages/CategoryPage";
import { BookDetailsPage } from "./pages/BookDetailsPage";
import { PricingPage } from "./pages/PricingPage";
import { AuthorProfilePage } from "./pages/AuthorProfilePage";
import { AboutPage } from "./pages/AboutPage";
import { SubmitManuscriptPage } from "./pages/SubmitManuscriptPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="publishing" element={<PublishingPage />} />
          <Route path="formatting" element={<FormattingPage />} />
          <Route path="cover-design" element={<CoverDesignPage />} />
          <Route path="books" element={<BooksPage />} />
          <Route path="books/category/:slug" element={<CategoryPage />} />
          <Route path="books/:id" element={<BookDetailsPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="submit-manuscript" element={<SubmitManuscriptPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
