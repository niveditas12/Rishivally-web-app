import React, { useState, useEffect } from 'react';
import { getBlogs, getCategories } from '../API/Api';
import { Link } from 'react-router-dom';
import { getHomePageData } from '../API/Api';

const BlogBanner = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null)
    const [categories, setCategories] = useState([]);
    const [contactData, setContactData] = useState(null);


    useEffect(() => {
        const fetchContactPageData = async () => {
            try {
                const data = await getHomePageData('blog_page');
                setContactData(data.data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching contact page data:", error);
                setLoading(false);
            }
        };

        fetchContactPageData();
    }, []);

    const jsonData = contactData?.json;

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await getBlogs();

                if (response.status && response.data) {
                    setBlogs(response.data);
                }
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchBlogs();
    }, []);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await getCategories();
                if (response.status) {
                    setCategories(response.data);
                } else {
                    setError("No categories found.");
                }
            } catch (err) {
                console.error("Failed to fetch categories:", err);
                setError("Failed to load categories. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    const truncateDescription = (html) => {
        const temp = document.createElement('div');
        temp.innerHTML = html;
        const text = temp.textContent || temp.innerText || '';
        const words = text.split(' ').slice(0, 30).join(' ');
        return words + (text.split(' ').length > 30 ? '...' : '');
    };


    return (
        <>
            <div>
                <header className="page">
                    <div className="page_main container-fluid">
                        <div className="container">
                            <h1 className="page_header">{jsonData?.top_banner?.title}</h1>
                        </div>
                    </div>
                    <div className="container contact-hamburg">
                        <ul className="page_breadcrumbs d-flex flex-wrap">
                            <li className="page_breadcrumbs-item">
                                <Link className="link" to="/">Home</Link>
                            </li>
                            <li className="page_breadcrumbs-item current">
                                <span>Blogs</span>
                            </li>
                        </ul>
                    </div>
                </header>
                <main className="news section">
                    <div className="container d-md-flex justify-content-between">
                        <div className="news_wrapper">
                            <ul className="news_list">
                                {blogs.map(blog => (
                                    <li className="news_list-item thumbnail-img" key={blog.id}>
                                        <div className="media">
                                            <picture>
                                                <source data-srcset={blog.imageUrl} srcset={blog.imageUrl} type="image/webp" />
                                                <img className="lazy" data-src={blog.imageUrl} src={blog.imageUrl} alt="media" />
                                            </picture>
                                        </div>
                                        <div className="main">
                                            <div className="main_metadata">

                                                {/* <span className="main_metadata-item">
                                                    <i className="icon-calendar_day icon"></i>
                                                    {new Date(blog.createdAt).toLocaleDateString('en-GB')}
                                                </span> */}
                                            </div>
                                            <h4 className="main_title">{blog.title}</h4>
                                            <div className="main_text" dangerouslySetInnerHTML={{ __html: truncateDescription(blog.description) }} />
                                            <Link className="main_link btn--underline" to={`/blog-details/${blog.slug}`}>Read more</Link>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            {/* <ul className="pagination d-flex align-items-center">
                                <li className="pagination-page">
                                    <a className="pagination-page_link d-flex align-items-center justify-content-center" href="#" data-current="true">1</a>
                                </li>
                                <li className="pagination-page">
                                    <a className="pagination-page_link d-flex align-items-center justify-content-center" href="#">2</a>
                                </li>
                                <li className="pagination-page">
                                    <a className="pagination-page_link d-flex align-items-center justify-content-center" href="#">3</a>
                                </li>
                            </ul> */}
                        </div>

                    </div>
                </main>
            </div>
        </>
    );
}

export default BlogBanner;
