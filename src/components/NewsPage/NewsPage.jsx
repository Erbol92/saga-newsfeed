import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchNewsRequested, fetchUpdateNewsRequested } from "../../reducer/newsReduser";
import { News } from "./News";
import { HasMore } from "../HasMore";
import { Loader } from '../Loader/Loader'


export const NewsPage = () => {
    const dispatch = useDispatch();
    const {news, error, loading, hasMore, lastId} = useSelector(state=>state.news)
    const {loading:updateLoading , error:updateError} = useSelector(state=> state.news.update)
    useEffect(()=>{
        dispatch(fetchNewsRequested())
    },[dispatch])    

    if (loading || error) return <Loader/>
    if (news.length > 0)
    return (
        <div>
            {news.map(item=>(
                <News key={item.id} news={item}/>
            ))}
            {hasMore && <HasMore foo={() => dispatch(fetchUpdateNewsRequested(lastId))}/>}
            {(updateLoading || updateError) && <Loader/>}
        </div>
    )
}