import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogs } from '../API/Api';

const BlogDetails = () => {
    const { slug } = useParams();
    const [blogs, setBlogs] = useState([]);
    const [currentBlog, setCurrentBlog] = useState(null);
    const [loading, setLoading] = useState(true);



    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const response = await getBlogs();
                if (response.status && response.data) {
                    setBlogs(response.data);
                    const foundBlog = response.data.find(blog => blog.slug === slug);
                    setCurrentBlog(foundBlog);
                }
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        fetchBlogs();
    }, [slug]);

    if (loading) {
        return <div className="container text-center py-8">Loading blog post...</div>;
    }



    return (
        <div className="blog-details-page">
            <header className="page">
                <div className="page_main container-fluid">
                    <div className="container">
                        <h1 className="page_header">Blog Details</h1>
                    </div>
                </div>
           
            </header>

            <main className="news section">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="md:col-span-1">
                            <aside className="related-blogs">
                                <h2 className="text-xl font-bold mb-4"> Blogs</h2>
                                <div className="current-blog">
                                    <h1 className="text-2xl font-semibold mb-2">{currentBlog.title}</h1>
                                    <img src={currentBlog.banner_image} alt={currentBlog.title} className="w-full h-auto mb-4" />
                                    <div dangerouslySetInnerHTML={{ __html: currentBlog.description }} />
                                </div>
                            </aside>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default BlogDetails;