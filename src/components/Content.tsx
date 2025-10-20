import styled from "./Content.module.scss";

const Content = () => {
  return (
    <main className={styled.contentPage}>
      <div className={styled.articleList}>
        <article className={styled.article}>
          <img
            className={styled.articleImage}
            src="https://kits.astylers.com/kaber/wp-content/uploads/sites/21/2025/09/image-demo_image1-2.jpg"
            alt="Article Image"
          />
          <div>
            <h2 className={styled.articleTitle}><a href="#">First Post Title</a></h2>
            <span className={styled.articleDate}>October 17, 2025</span>
          </div>
        </article>
        <article className={styled.article}>
          <img
            className={styled.articleImage}
            src="https://kits.astylers.com/kaber/wp-content/uploads/sites/21/2025/09/image-demo_image1-2.jpg"
            alt="Article Image"
          />

          <div>
            <h2 className={styled.articleTitle}>
              <a href="#">
                Top Benefits of Running for Your Physical and Mental Health
              </a>
            </h2>
            <p className={styled.articleDate}>20/05/2025</p>
          </div>
        </article>
        <article className={styled.article}>
          <img
            className={styled.articleImage}
            src="https://kits.astylers.com/kaber/wp-content/uploads/sites/21/2025/09/image-demo_image1-2.jpg"
            alt="Article Image"
          />
          <div>
            <h2 className={styled.articleTitle}>
              <a href="#">
                Top Benefits of Enrolling Your Child in Soccer Programs
              </a>
            </h2>
            <p className={styled.articleDate}>20/05/2025</p>
          </div>
        </article>
      </div>
    </main>
  );
};

export default Content;