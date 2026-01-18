import './Loader.css'

export const Loader = () => {
    return (
        <div className="spinnerBlock">
            <div className='loader'>
                <span className="spinner"></span>
                <span className="loadingText">Загрузка...</span>
            </div>
        </div>
    )
}