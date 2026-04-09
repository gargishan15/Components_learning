import React, { useCallback, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Button, Input, Select, RTE } from '../index'
import Service from '../../appwrite/service'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

function PostForm({ post }) {
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        }
    })

    const navigate = useNavigate()
    const userData = useSelector(state => state.auth.userData)

    const submit = async (data) => {
        try {
            let file = null

            // upload new image if exists
            if (data.image?.[0]) {
                file = await Service.uploadFile(data.image[0])
            }

            if (post) {
                // delete old image if new uploaded
                if (file && post.featuredImage) {
                    await Service.deleteFile(post.featuredImage)
                }

                const dbPost = await Service.updatePost(post.$id, {
                    ...data,
                    featuredImage: file ? file.$id : post.featuredImage,
                })

                if (dbPost) navigate(`/post/${dbPost.$id}`)
            } else {
                if (!file) return

                const dbPost = await Service.createPost({
                    ...data,
                    featuredImage: file.$id,
                    userId: userData.$id
                })

                if (dbPost) navigate(`/post/${dbPost.$id}`)
            }
        } catch (error) {
            console.error(error)
        }
    }

    const slugTransform = useCallback((value) => {
        return value
            ?.trim()
            .toLowerCase()
            .replace(/[^a-zA-Z\d\s]+/g, "-")
            .replace(/\s/g, "-") || ""
    }, [])

    useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true })
            }
        })
        return () => subscription.unsubscribe()
    }, [watch, slugTransform, setValue])

    return (
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            <div className="w-2/3 px-2">
                <Input label="Title" {...register("title", { required: true })} />
                <Input
                    label="Slug"
                    {...register("slug", { required: true })}
                    onInput={(e) =>
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true })
                    }
                />
                <RTE label="Content" name="content" control={control} defaultValue={getValues("content")} />
            </div>

            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image"
                    type="file"
                    accept="image/*"
                    {...register("image", { required: !post })}
                />

                {post && (
                    <img
                        src={Service.getFilePreview(post.featuredImage)}
                        alt={post.title}
                        className="rounded-lg mb-4"
                    />
                )}

                <Select options={["active", "inactive"]} {...register("status")} />

                <Button type="submit" className="w-full">
                    {post ? "Update" : "Submit"}
                </Button>
            </div>
        </form>
    )
}

export default PostForm
