import { filesMapping } from "../util/Mappings";
import placeholder from "../assets/img-placeholder.svg";

export const api = {

    documents: {
        getContent: async (entityGroup) => {
            const response = await fetch(`/api/documents/download/content/${entityGroup}`);
            if (response.ok) {
                return await response.text();
            }
            return "[missing data]"
        },
        getPreview: (entityGroup) => {
            return `/api/documents/download/preview/${entityGroup}`;
        },
    },

    actors: {
        mapping: (actors) => actors.map(
            item => ({
                id: item.id,
                fullName: item.fullName,
                description: item.shortDescription,
                longDescription: item.description,
                previews: filesMapping(item.previews, placeholder),
                shows: item.shows?.map(
                    show => ({
                        id: show.id,
                        title: show.title,
                        picture: filesMapping(show.poster, placeholder)[0]
                    })
                ) ?? []
            })
        ),
        endpoint: "/api/actors"
    },

    shows: {
        mapping: (shows) => shows.map(
            item => ({
                id: item.id,
                title: item.title,
                description: item.shortDescription,
                longDescription: item.description,
                previews: filesMapping([...item.poster, ...item.previews], placeholder),
                link: item.afiches ? item.afiches[0]?.checkoutLink ?? '' : '',
                actors: item.actors?.map(
                    actor => ({
                        id: actor.id,
                        fullName: actor.fullName,
                        description: actor.shortDescription,
                        picture: filesMapping(actor.previews, placeholder)[0]
                    })
                ) ?? []
            })
        ),
        endpoint: "/api/shows"
    },

    afiches: {
        mapping: (afiches) => afiches.map(
            item => ({
                id: item.id,
                title: item.show.title,
                description: item.show.shortDescription,
                longDescription: item.show.description,
                previews: filesMapping([...item.show.poster, ...item.show.previews], placeholder),
                date: new Date(item.schedule),
                time: item.time,
                price: item.price,
                link: item.checkoutLink,
                actors: item.show.actor?.map(
                    actor => ({
                        id: actor.id,
                        fullName: actor.fullName,
                        description: actor.shortDescription,
                        picture: filesMapping(actor.previews, placeholder)[0]
                    })
                ) ?? []
            })
        ),
        endpoint: "/api/afiches",
        identifiers: "/api/afiches/identifiers"
    },

    reviews: {
        mapping: (reviews) => reviews.map(
            item => ({
                id: item.id,
                fullName: item.name,
                city: item.city,
                comment: item.review,
                adminComment: item.comment
            })
        ),
        endpoint: "/api/reviews",
        review: "/api/reviews/review"
    },

    partners: {
        mapping: (partners) => partners,
        endpoint: "/api/partners"
    }

};

export const submitForm = (event) => {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    fetch(form.action, { body: formData, method: form.method })
        .then(response => response.ok ? location.reload() : response.text().then(alert));
}