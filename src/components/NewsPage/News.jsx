import comment from '../../assets/comment.png'
import like from '../../assets/likeVk.png'
import repost from '../../assets/repost.png'
import logo from '../../assets/slack.png'
import './News.css'


export const News = ({news}) => {
    const date = new Date(news.date * 1000);
    return (
        <div className='news'>
            <div className="newsHeader">
                <div className="newsHeader-logo"><img src={logo} width={64} height={64} /></div>
                <div className="newsHeader-title">
                    <a href="">Университет интернет-профессий Нетология</a>
                    <p className="date">{date.toLocaleString()}</p>
                </div>
            </div>
            <div className='newsText'>
                {news.text}
            </div>
            <hr />
            <div className="newsFooter">
                <div className="newsFooter-actions">
                    <span><img src={like} width={32} height={32} />{news.likes.count}</span>
                    <img src={comment} width={32} height={32} />
                    <img src={repost} width={32} height={32} />
                </div>
                <div className="newsFooter-views">👀 {news.views.count}</div>
            </div>            
        </div>
    )
}




















