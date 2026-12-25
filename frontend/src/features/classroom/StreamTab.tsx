import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { Avatar, Button, Card, Confirm, Empty, FileList, FilePicker, IconButton, Load, inputClass } from '@/components/ui'
import { useAuth } from '@/features/auth/AuthProvider'
import { ago, cn, due, plural } from '@/lib/format'
import { useAll, useSend } from '@/lib/query'
import type { Classwork, FileRef, Post } from '@/types'
import type { ClassTabProps } from './ClassPage'

export default function StreamTab({ room, canManage }: ClassTabProps) {
  const { user } = useAuth()
  const posts = useAll<Post>(`/classes/${room.id}/posts/`)
  const work = useAll<Classwork>(`/classes/${room.id}/classwork/`)
  const upcoming = work.items.filter(item => item.dueAt && item.dueAt > new Date().toISOString()).sort((a, b) => a.dueAt!.localeCompare(b.dueAt!)).slice(0, 4)
  const canPost = user!.role !== 'parent' && !room.archived

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_300px]">
      <div className="grid gap-4">
        {canPost && <Composer classId={room.id} canManage={canManage} />}
        <Load query={posts}>
          {() => posts.items.length === 0
            ? <Card><Empty title="No posts yet">{canManage ? 'Share a first message with your class.' : 'Messages from your teacher appear here.'}</Empty></Card>
            : posts.items.map(post => <PostCard key={post.id} post={post} canComment={canPost} canDelete={canManage || post.authorId === (user!.profileId ?? user!.id)} />)}
        </Load>
      </div>
      <aside className="grid gap-4 max-lg:order-first">
        <Card title="Coming up">
          {upcoming.length === 0 ? <p>Nothing is due soon.</p> : (
            <ul className="grid gap-3">
              {upcoming.map(item => (
                <li key={item.id}>
                  <Link to={`/app/classes/${room.id}/work/${item.id}`} className="font-semibold text-ink hover:underline">{item.title}</Link>
                  <span className="block text-sm text-muted">{due(item.dueAt)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        {room.description && <Card title="About this class" className="max-lg:hidden"><p>{room.description}</p><p className="mt-3 text-sm text-muted">{plural(room.studentCount, 'student')}</p></Card>}
      </aside>
    </div>
  )
}

function Composer({ classId, canManage }: { classId: string; canManage: boolean }) {
  const [body, setBody] = useState('')
  const [files, setFiles] = useState<FileRef[]>([])
  const [open, setOpen] = useState(false)
  const { send, pending } = useSend()
  return (
    <Card>
      <form onSubmit={async event => {
        event.preventDefault()
        if ((await send('POST', `/classes/${classId}/posts/`, { body: body.trim(), files }, 'Posted')) !== undefined) { setBody(''); setFiles([]); setOpen(false) }
      }}>
        <textarea aria-label="Write a post" value={body} onFocus={() => setOpen(true)} onChange={event => setBody(event.target.value)} rows={open ? 4 : 1} placeholder={canManage ? 'Tell your class something' : 'Ask or share something with the class'} className={cn(inputClass, 'resize-none py-2.5')} />
        {open && (
          <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
            <FilePicker files={files} onChange={setFiles} />
            <span className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => { setOpen(false); setBody(''); setFiles([]) }}>Cancel</Button>
              <Button type="submit" size="sm" disabled={pending || !body.trim()}>Post</Button>
            </span>
          </div>
        )}
      </form>
    </Card>
  )
}

function PostCard({ post, canComment, canDelete }: { post: Post; canComment: boolean; canDelete: boolean }) {
  const [comment, setComment] = useState('')
  const [deleting, setDeleting] = useState(false)
  const { send, pending } = useSend()
  return (
    <Card>
      <header className="flex items-center gap-3">
        <Avatar name={post.authorName} />
        <div className="min-w-0 flex-1">
          <span className="block font-semibold text-ink">{post.authorName}</span>
          <time dateTime={post.createdAt} className="text-sm text-muted">{ago(post.createdAt)}</time>
        </div>
        {canDelete && <IconButton label="Delete post" onClick={() => setDeleting(true)}><Trash2 size={17} /></IconButton>}
      </header>
      <p className="mt-3 max-w-[70ch] whitespace-pre-line text-ink">{post.body}</p>
      {post.files.length > 0 && <div className="mt-3"><FileList files={post.files} /></div>}
      {post.comments.length > 0 && (
        <ul className="mt-4 grid gap-3 border-t border-line pt-4">
          {post.comments.map(item => (
            <li key={item.id} className="flex gap-3">
              <Avatar name={item.authorName} size="sm" />
              <div><span className="font-semibold text-ink">{item.authorName}</span> <span className="text-sm text-muted">{ago(item.createdAt)}</span><p>{item.body}</p></div>
            </li>
          ))}
        </ul>
      )}
      {canComment && (
        <form className="mt-4 flex gap-2" onSubmit={async event => { event.preventDefault(); if ((await send('POST', `/posts/${post.id}/comments/`, { body: comment.trim() })) !== undefined) setComment('') }}>
          <input aria-label="Add a comment" value={comment} onChange={event => setComment(event.target.value)} placeholder="Add a comment" className={inputClass} />
          {comment.trim() && <Button type="submit" disabled={pending}>Reply</Button>}
        </form>
      )}
      {deleting && <Confirm title="Delete this post?" message="The post and its comments are removed for everyone." action="Delete post" pending={pending} onClose={() => setDeleting(false)} onConfirm={() => void send('DELETE', `/posts/${post.id}/`, undefined, 'Post deleted')} />}
    </Card>
  )
}
