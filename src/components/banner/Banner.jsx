import './banner.css'
function Banner({ text = 'Your banner text', children, className = '' }) {
    return (
        <div class={`banner ${className}`}>
            {children}
        </div>
    )
}

export default Banner