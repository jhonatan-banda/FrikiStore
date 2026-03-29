export const getDirectImageURL = (url: string) => {
    if (url.includes('drive.google.com')) {
        let fileId = '';
        if (url.includes('/d/')) {
            fileId = url.split('/d/')[1]?.split('/')[0] || '';
        } else if (url.includes('id=')) {
            fileId = url.split('id=')[1]?.split('&')[0] || '';
        }

        if (fileId) return `https://lh3.googleusercontent.com/d/${fileId}`;
    }
    return url;
};
