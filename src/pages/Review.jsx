import Style from '../components/Style.jsx';
import Header from '../components/Header.jsx';
import ClientReviews from '../sections/review/ClientReviews.jsx';
import Footer from '../components/Footer.jsx';
import baseCss from '../styles/shared/base.css?raw';
import clientReviewsCss from '../styles/review/client-reviews.css?raw';
import cdFooterCss from '../styles/shared/cd-footer.css?raw';

/* Page: review.html */
export default function ReviewPage() {
  return (
    <>
      <title>Chardham Traveller Reviews</title>
      <Style css={baseCss} />
      <Header />
      <ClientReviews />
      <Style css={clientReviewsCss} />
      <Footer mantra="chardham" />
      <Style css={cdFooterCss} />
    </>
  );
}
