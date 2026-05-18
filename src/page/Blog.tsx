import React from 'react';
import { Link } from 'react-router-dom';

const Blog: React.FC = () => {
  return (
    <>
      {/* Breadcrumb Begin */}
      <div className="breadcrumb-option">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__text">
                <h2>Tin tức</h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-6">
              <div className="breadcrumb__links">
                <Link to="/">Trang chủ</Link>
                <span>Tin tức</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Breadcrumb End */}

      {/* Blog Section Begin */}
      <section className="blog spad">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              {[1, 2, 3, 4].map((id) => (
                <div className="blog__item" key={id}>
                  <div className="blog__item__pic set-bg" data-setbg={`/img/blog/blog-${id}.jpg`}>
                    <div className="blog__pic__inner">
                      <div className="label">Công thức</div>
                      <ul>
                        <li>
                          Bởi <span>James Myers</span>
                        </li>
                        <li>13 Th11 2020</li>
                        <li>112 Lượt xem</li>
                      </ul>
                    </div>
                  </div>
                  <div className="blog__item__text">
                    <h2>Tiêu đề bài viết {id}</h2>
                    <p>
                      Thảo mộc rất thú vị và dễ trồng. Khi thu hoạch, chúng làm cho những bữa ăn đơn giản nhất cũng trở nên tuyệt vời. 
                      Bằng cách sử dụng các loại thảo mộc trong nấu ăn, bạn có thể dễ dàng thay đổi hương vị của các công thức nấu ăn...
                    </p>
                    <Link to="/blog-details">ĐỌC THÊM</Link>
                  </div>
                </div>
              ))}
              <div className="shop__pagination">
                <a href="#">1</a>
                <a href="#">2</a>
                <a href="#">3</a>
                <a href="#">
                  <span className="arrow_carrot-right"></span>
                </a>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="blog__sidebar">
                <div className="blog__sidebar__search">
                  <form action="#">
                    <input type="text" placeholder="Nhập từ khóa" />
                    <button type="submit">
                      <i className="fa fa-search"></i>
                    </button>
                  </form>
                </div>
                {/* ... other sidebar items ... */}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Blog Section End */}
    </>
  );
};

export default Blog;
